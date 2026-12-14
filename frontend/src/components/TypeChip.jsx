import { getTypeColor, getTypeLabel, getTypeTextColor } from "../utils/types";
import './TypeChip.css'

function TypeChip({ type }) {
  return (
    <span
      className="type-chip"
      style={{
        '--type-color': getTypeColor(type),
        '--type-text': getTypeTextColor(type)
      }}
    >
      {getTypeLabel(type)}
    </span>
  )
}
export default TypeChip