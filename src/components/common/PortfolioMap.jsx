import { useState } from 'react';

const portfolioStates = [
  { name: 'Chhattisgarh', position: 'left-[46.4694%] top-[52.4260%]', clients: 'AMP' },
  { name: 'Karnataka', position: 'left-[22.5958%] top-[77.5740%]', clients: 'AMP, Hero Future Energies' },
  { name: 'Madhya Pradesh', position: 'left-[33.9610%] top-[47.2189%]', clients: 'AMP' },
  { name: 'Maharashtra', position: 'left-[28.2448%] top-[57.5740%]', clients: 'M+ Solar by PETRONAS, AMP' },
  { name: 'Odisha', position: 'left-[56.0188%] top-[55.8580%]', clients: 'AMP' },
  { name: 'Rajasthan', position: 'left-[20.2421%] top-[35.4438%]', clients: 'AMP' },
  { name: 'Tamil Nadu', position: 'left-[32.2798%] top-[86.8047%]', clients: 'Larsen & Toubro, AMP' },
  { name: 'Telangana', position: 'left-[34.5662%] top-[63.6095%]', clients: 'Mytrah, Solarig' },
  { name: 'Uttar Pradesh', position: 'left-[41.8964%] top-[34.4970%]', clients: 'AMP' },
];

export default function PortfolioMap() {
  const [active, setActive] = useState(3);
  const state = portfolioStates[active];

  return (
    <div className="bg-white [border:1px_solid_var(--brand-line)] rounded-lg shadow-[0_10px_40px_#2e17170c]">
      <div className={`
        [padding:12px_15px] [border-bottom:1px_solid_var(--brand-line)] flex items-center gap-[9px] font-extrabold
        text-[length:.875rem]
      `}><span className="w-2 h-2 rounded-full bg-primary" /> Project locations in India</div>
      <div className="relative w-[min(73%,252px)] [margin:8px_auto] [&_img]:w-full [&_img]:h-auto">
        <img src="/india-portfolio.svg" width="1487" height="1690" loading="lazy" alt="Map of India showing Volga's portfolio locations" />
        {portfolioStates.map(({ name, position }, index) => (
          <button
            key={name}
            type="button"
            tabIndex={-1}
            className={`
              absolute w-[27px] h-[27px] rounded-full [transform:translate(-50%,-50%)] grid place-items-center
              after:content-[''] after:w-[11px] after:h-[11px] after:bg-primary after:[border:2px_solid_white]
              ${position} after:rounded-full after:shadow-[0_0_0_1px_#c0020f55]
              [&[aria-pressed='true']::after]:shadow-[0_0_0_5px_#c0020f2c,0_0_0_1px_var(--brand-red)]
              [&:hover::after]:shadow-[0_0_0_5px_#c0020f2c,0_0_0_1px_var(--brand-red)]
            `}
            aria-label={name}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
      <div className="[border-top:1px_solid_var(--brand-line)] [padding:11px_14px]">
        <div className={`
          flex flex-wrap gap-1.5 [&_button]:min-h-[33px] [&_button]:rounded [&_button]:[padding:5px_9px]
          [&_button]:[border:1px_solid_var(--brand-line)] [&_button]:text-[length:.83rem] [&_button]:font-bold
          [&_button:hover]:bg-[#fbebed] [&_button:hover]:border-[#edbfc4] [&_button:hover]:text-primary-deep
          [&_button[aria-pressed='true']]:bg-[#fbebed] [&_button[aria-pressed='true']]:border-[#edbfc4]
          [&_button[aria-pressed='true']]:text-primary-deep
        `} role="group" aria-label="Portfolio states">
          {portfolioStates.map(({ name }, index) => (
            <button key={name} type="button" onClick={() => setActive(index)} aria-pressed={active === index}>{name}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-[3px_12px] pt-3 min-h-[39px] text-[length:.875rem] [&_span]:text-copy" aria-live="polite"><strong>{state.name}</strong><span>{state.clients}</span></div>
      </div>
    </div>
  );
}
