"""Stage a report module without replacing unrelated runtime changes."""
import ast
import subprocess
import sys
from pathlib import Path


def merge(active, base, target):
    result = subprocess.run(["git", "merge-file", "-p", active, base, target],
                            stdout=subprocess.PIPE, check=False)
    if result.returncode == 0:
        return result.stdout
    if result.returncode > 127 or active.name != "rundeck_prod_monthly_storage.py":
        raise ValueError("overlapping source changes")
    # A formatted or locally extended storage handler can overlap the same lines.
    # Reconcile only the two changed functions. Keep all other source verbatim.
    def functions(source):
        return {f.name: f for f in ast.parse(source).body if isinstance(f, ast.FunctionDef)}
    lines = active.read_bytes().splitlines(keepends=True)
    live, old, new = [functions(p.read_bytes()) for p in (active, base, target)]
    edits = []
    for name in ("monthly_storage_evidence", "monthly_storage"):
        f = live[name]
        if ast.dump(f) == ast.dump(new[name]):
            continue
        if ast.dump(f) == ast.dump(old[name]):
            dest = new[name]
        else:
            # Carry forward local SQL, mount handling and storage validation.
            dest = f
            if not any(a.arg == "end_date" for a in f.args.args):
                raise ValueError("date-aware storage required")
            for key in ("start_time", "end_time"):
                if any(a.arg == key for a in f.args.args + f.args.kwonlyargs):
                    raise ValueError("partially timed signature")
                dest.args.kwonlyargs.append(ast.arg(arg=key, annotation=ast.parse("str | None", mode="eval").body))
                dest.args.kw_defaults.append(ast.Constant(None))
            evidence = name == "monthly_storage_evidence"
            callee = "calendar_custom_bounds" if evidence else "monthly_storage_evidence"
            calls = [c for c in ast.walk(f) if isinstance(c, ast.Call) and
                     isinstance(c.func, ast.Name) and c.func.id == callee]
            if len(calls) != 1:
                raise ValueError("unexpected call to " + callee)
            for key in ("start_time", "end_time"):
                calls[0].keywords.append(ast.keyword(arg=key, value=ast.Name(id=key, ctx=ast.Load())))
            if evidence:
                guard = next(s for s in new[name].body if isinstance(s, ast.If) and
                             "start_time" in ast.unparse(s.test))
                dest.body.insert(1 if ast.get_docstring(f) else 0, guard)
                returns = [s.value for s in f.body if isinstance(s, ast.Return) and isinstance(s.value, ast.Dict)]
                if len(returns) != 1 or not {"items","end_date","period"} <= {getattr(k,"value",None) for k in returns[0].keys}:
                    raise ValueError("unknown storage response shape")
                for key in ("start_time","end_time"):
                    returns[0].keys.append(ast.Constant(key))
                    returns[0].values.append(ast.Name(id=key, ctx=ast.Load()))
        start = min([f.lineno] + [d.lineno for d in f.decorator_list]) - 1
        edits.append((start, f.end_lineno, (ast.unparse(ast.fix_missing_locations(dest))+"\n").encode()))
    for start, end, value in sorted(edits, reverse=True):
        lines[start:end] = [value]
    return b"".join(lines)


if __name__ == "__main__":
    active, base, target, output = map(Path, sys.argv[1:])
    try:
        data = merge(active, base, target)
        compile(data, str(output), "exec")
        if output.is_symlink() or output.samefile(active):
            raise ValueError("not an isolated staging file")
        output.write_bytes(data)
    except (KeyError, ValueError, SyntaxError, StopIteration) as exc:
        raise SystemExit(f"BLOCKED: {active.name} {exc}") from None
