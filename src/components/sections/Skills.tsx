import { skills } from '../../data/skills';
export function Skills() {
  return (
    <div>
      <p>
        Project experience appears in bold. Other topics come from coursework and
        practice.
      </p>
      {skills.map(([Icon, name, used, study]) => (
        <div className="row" key={name}>
          <h3>
            <Icon />
            {name}
          </h3>
          <p>
            <strong>{used}</strong>
            {study && ' · ' + study}
          </p>
        </div>
      ))}
    </div>
  );
}
