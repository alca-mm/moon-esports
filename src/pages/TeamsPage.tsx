import PageHero from '../components/layout/PageHero';
import TeamCard from '../components/teams/TeamCard';
import SectionHeading from '../components/ui/SectionHeading';
import { teamsByPhase } from '../data/teams';

export default function TeamsPage() {
  return (
    <>
      <PageHero
        title="Unsere Teams"
        sub="Drei Kader auf verschiedenen Leistungsebenen, verbunden durch dieselben Werte und denselben Antrieb."
        moon={{ phase: 0.06, x: 0.64, y: 0.5, r: 0.55, mobile: { x: 0.4, y: 0.32, r: 0.55, opacity: 0.6 } }}
        short
      />

      <section className="teams">
        <div className="container">
          <SectionHeading
            title="Vom Aufbau bis Diamond"
            sub="Jedes Team steht für eine andere Stufe des Wettbewerbs, und jede Stufe für eine Phase des Mondes."
          />
        </div>
        {teamsByPhase.map((team) => <TeamCard key={team.id} team={team} />)}
      </section>
    </>
  );
}
