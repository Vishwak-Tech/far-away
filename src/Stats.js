export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start Adding Some Items to your Packing List🧳</em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer className='stats'>
      <em>
        {percentage === 100 ? 'You got Everything ! Ready To Go ✈️' :
          `💼 You Have ${numItems} items on Your List,
         and You already packed ${numPacked} (${percentage}%)`}
      </em>
    </footer>
  );
}
