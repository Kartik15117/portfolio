import { achievements } from '../../data/achievements';
export function Achievements() {
  return (
    <div>
      {achievements.map(([name, issuer]) => (
        <div key={name} className="row">
          <h3>{name}</h3>
          <p>{issuer}</p>
        </div>
      ))}
    </div>
  );
}
