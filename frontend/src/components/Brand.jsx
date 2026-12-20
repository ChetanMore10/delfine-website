function Brand({ footer = false }) {
  if (!footer) {
    return <img alt="" className="brand-logo" height="78" src="/images/delfine-logo.webp" width="183" />
  }

  return (
    <span className="brand-wordmark footer-wordmark">
      <span className="brand-word">Delfine</span>
      <span className="brand-subtitle">INDIA TECHNOLOGY</span>
    </span>
  )
}

export default Brand
