import { Link } from 'react-router-dom';
import Card from '@components/base/card/Card';
import { updates } from '@data/updates';
import './RecentUpdates.css';

const RecentUpdates = () => {
  return (
    <section className="recent-updates">
      <h2>Recent Updates</h2>
      <div className="updates-list">
        {updates.map((update) => (
          <Card key={update.id}>
            <div className="update-date">{new Date(update.date).toLocaleDateString()}</div>
            <p className="update-content">{update.content}</p>
            {update.link && (
              <Link to={update.link} className="update-link">
                Read more →
              </Link>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
};

export default RecentUpdates;
