import { experiences } from '../../data/experience';
import { Timeline } from '../ui/Timeline';
export function Experience() {
  return <Timeline items={experiences} />;
}
