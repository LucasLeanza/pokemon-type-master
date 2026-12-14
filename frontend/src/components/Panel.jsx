import './Panel.css'

/**
 * Caja base del dashboard
 * 
 * Props:
 * -title: titulo opcional del panel
 * -actions: elementos opcionales a la derecha del titulo (botones, filtros)
 * -className: clases extras para posicionar el panel desde afuera
 * -children: el contenido
 */

function Panel({ title, actions, className = '', children }) {
  return (
    <section className={`panel ${className}`}>
      {(title || actions) && (
        <div className="panel__header">
          {title && <h2 className='panel__title'>{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  )
}

export default Panel