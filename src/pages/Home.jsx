import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    {
      title: 'Responsive Design',
      description: 'Works on mobile, tablet and desktop devices.'
    },
    {
      title: 'Reusable Components',
      description: 'Uses reusable Button and Card components.'
    },
    {
      title: 'Dark Mode',
      description: 'Supports light and dark themes.'
    }
  ];

  return (
    <div className="space-y-12">

      <section className="flex flex-col items-center gap-8 rounded-card bg-surface p-8 md:flex-row md:justify-between md:p-12">

        <div className="max-w-xl">
          <h1 className="mb-4 text-4xl font-bold">
            Welcome to frontend-lab
          </h1>

          <p className="mb-6 text-muted">
            Learn modern web development with React,
            Tailwind CSS and reusable components.
          </p>

          <Link to="/users">
            <Button>Explore Users</Button>
          </Link>
        </div>

        <div className="text-8xl" aria-hidden="true">
          💻
        </div>

      </section>

      <section>
        <h2 className="mb-6 text-2xl font-bold">
          Our Features
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">

          {features.map((feature) => (
            <Card key={feature.title}>
              <h3 className="mb-2 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="text-muted">
                {feature.description}
              </p>
            </Card>
          ))}

        </div>
      </section>

    </div>
  );
}
