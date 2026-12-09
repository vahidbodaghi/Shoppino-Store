
function CardGrid({
  name,
  data = [],
  renderItem,
  columns = "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4",
}) {
  const activeData = data.filter(
    (item) => item.isActive !== false
  );

  if (activeData.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 py-16 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No {name} found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Try changing your filters or search for something else.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid gap-4 sm:gap-6 ${columns}`}>
      {activeData.map((item) => renderItem(item))}
    </div>
  );
}

export default CardGrid;
