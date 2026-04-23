interface Props {
  onAdd: () => void
}

export function AddBetween({ onAdd }: Props) {
  return (
    <div className="add-between" onClick={onAdd} title="Add section here">
      <span className="plus">+</span>
    </div>
  )
}
