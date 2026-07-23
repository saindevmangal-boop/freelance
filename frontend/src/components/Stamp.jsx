const palettes = {
  neutral: 'border-ink-300 text-ink-600',
  forest: 'border-forest-500 text-forest-600',
  amber: 'border-amber-500 text-amber-600',
  clay: 'border-clay-500 text-clay-600',
};

const Stamp = ({ children, tone = 'neutral', as: Comp = 'span', ...rest }) => (
  <Comp className={`stamp ${palettes[tone]}`} {...rest}>
    {children}
  </Comp>
);

export default Stamp;