const handset =
  'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z'

/** Decorative: always sits beside a text label. */
export default function Icon({ name }) {
  return (
    <svg className={`icon ${name}`} viewBox="0 0 24 24" aria-hidden="true">
      {name === 'phone' ? (
        <path fill="currentColor" d={handset} />
      ) : (
        <>
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M2.500 21.500l1.400-5A9.300 9.300 0 1 1 7.400 20z" />
          <path fill="currentColor" transform="translate(6.200 6) scale(.49)" d={handset} />
        </>
      )}
    </svg>
  )
}
