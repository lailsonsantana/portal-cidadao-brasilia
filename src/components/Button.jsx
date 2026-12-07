export default function Button({ children, className = '', ...props }) {
  return (
    <button className={'min-h-11 rounded-full px-4 py-2 font-medium transition hover:opacity-90 ' + className} {...props}>
      {children}
    </button>
  )
}
