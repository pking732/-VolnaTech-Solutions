import './Loader.css'

export function Loader() {
  return (
    <div className="loaderWrap" role="status" aria-live="polite" aria-label="Загрузка">
      <div className="loaderCard">
        <div className="loaderSpinner" aria-hidden="true" />
        <div className="loaderText">Загрузка…</div>
      </div>
    </div>
  )
}

