const segments = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
};

export default function DigitalClock({ time }) {
  return (
    <span className="site-clock">
      <span className="site-clock__location">SEOUL</span>
      <time dateTime={time} aria-label={`Seoul time ${time}`}>
        <span className="digital-clock" aria-hidden="true">
          {Array.from(time).map((character, index) => character === ':' ? (
            <span key={index} className="digital-clock__colon" />
          ) : (
            <span key={index} className="digital-clock__digit">
              {Array.from('abcdefg').map((segment) => (
                <span key={segment} className={`digital-clock__segment digital-clock__segment--${segment}${segments[character]?.includes(segment) ? ' is-lit' : ''}`} />
              ))}
            </span>
          ))}
        </span>
      </time>
    </span>
  );
}
