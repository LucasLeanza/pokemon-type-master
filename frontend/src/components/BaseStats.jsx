import './BaseStats.css'

// Orden y nombres en pantalla de cada stat
// La Key es como viene en los datos de la API

const STATS = [
  { key: 'hp', label: 'PS' },
  { key: 'attack', label: 'Ataque' },
  { key: 'defense', label: 'Defensa' },
  { key: 'specialAttack', label: 'At. Esp.' },
  { key: 'specialDefense', label: 'Def. Esp.' },
  { key: 'speed', label: 'Velocidad' },
]

// El valor base mas alto posible en los juegos
const MAX_STAT = 255

/**
 * Barras de estadísticas base
 * La stat mas alta se resalta con el color de acento que recibe
 */

function BaseStats({ stats, accentColor }) {
  const highest = Math.max(...STATS.map(({ key }) => stats[key]))

  return (
    <div className="base-stats" style={{'--highlight': accentColor}}>
      <ul className="base-stats__list">
        {STATS.map(({key, label}) => {
          const value = stats[key]
          const percent = (value / MAX_STAT) * 100

          return (
            <li
              key={key}
              className={value === highest ? 'stat-row stat-row--highest' : 'stat-row'}
            >
              <span className="stat-row__label">{label}</span>
              <span className="stat-row__value">{value}</span>
              <div className="stat-row__track" aria-hidden="true">
                <div className="stat-row__fill" style={{ width: `${percent}%`}}/>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="base-stats__note">
        Barras sobre 255, el máximo posible. Resaltada su stat más alta.
      </p>
    </div>
  )
}

export default BaseStats