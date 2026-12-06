import React from 'react'
import SphereIcon from './SphereIcon.jsx'

export default function RundeckTerminalPreview() {
  return <section className="card mx-auto w-100 p-3 p-md-4" style={{ maxWidth: '36rem' }} aria-labelledby="terminal-preview-title">
    <div className="d-flex align-items-center gap-2 mb-3">
      <SphereIcon name="server" size={24} />
      <h3 id="terminal-preview-title" className="h5 mb-0">Administrator authentication</h3>
    </div>
    <p className="text-body-secondary">Restricted access to the server terminal.</p>
    <div className="alert alert-info" role="status">DEV preview only. Terminal connection and authentication are not enabled.</div>
    <div className="mb-3">
      <label className="form-label" htmlFor="terminal-preview-user">Username</label>
      <input className="form-control" id="terminal-preview-user" value="admin" readOnly autoComplete="off" />
    </div>
    <div className="mb-3">
      <label className="form-label" htmlFor="terminal-preview-password">Password</label>
      <input className="form-control" id="terminal-preview-password" type="password" placeholder="Administrator password" disabled autoComplete="off" />
    </div>
    <button className="btn btn-primary w-100" type="button" disabled>Unlock Terminal</button>
    <p className="small text-body-secondary mt-3 mb-0">No credentials are collected in this preview.</p>
  </section>
}
