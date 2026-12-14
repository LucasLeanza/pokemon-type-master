import TypeChip from './TypeChip'
import './TypeMatchups.css'

// Como se muestra cada multi
const MULTIPLIER_INFO = {
  4: { symbol: 'x4', label: 'Muy débil' },
  2: { symbol: 'x2', label: 'Débil' },
  0.5: { symbol: 'x½', label: 'Resiste' },
  0.25: { symbol: 'x¼', label: 'Resiste mucho' },
  0: { symbol: 'x0', label: 'Inmune' }
}

/**
 * Lista de tipos de ataque agrupados por el daño que le ahcen al Pokemon
 */

function TypeMatchups({ matchups}) {
  return (
    <div className="matchups">
      <ul className="matchups__list">
        {matchups.map(({multiplier, types}) => {
          const info = MULTIPLIER_INFO[multiplier]

          return (
            <li key={multiplier} className='matchup-row' data-multiplier={multiplier}>
              <span className="matchup-row__symbol">{info.symbol}</span>
              <span className="matchup-row__label">{info.label}</span>
              <div className="matchup-row__types">
                {types.map((type) => (
                  <TypeChip key={type} type={type} />
                ))}
              </div>
            </li>
          )
        })}
      </ul>

      <p className="matchups__note">Los tipos que no aparecen hacen daño normal (x1).</p>
    </div>
  )
}

export default TypeMatchups