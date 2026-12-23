/** Some records mark words as **important**. Show that as weight, not as asterisks. */
export function Rich({ children }: { children: string }) {
  return children.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i} className="font-semibold">{part}</strong> : part));
}
