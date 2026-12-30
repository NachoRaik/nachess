import { Header } from './components/Header';
import { ExplorePage } from './pages/ExplorePage';
import { OpeningPage } from './pages/OpeningPage';
import { OpeningsPage } from './pages/OpeningsPage';
import { TrainPage } from './pages/TrainPage';
import { useRoute } from './router';

export function App() {
  const route = useRoute();
  const { path, params } = route;
  const routeKey = `${path}?${params.toString()}`;

  let page;
  const openingMatch = path.match(/^\/opening\/([\w-]+)$/);
  if (openingMatch) {
    page = <OpeningPage key={openingMatch[1]} id={openingMatch[1]} lineParam={params.get('line')} />;
  } else if (path === '/explore') {
    page = <ExplorePage key={routeKey} movesParam={params.get('moves')} />;
  } else if (path === '/train') {
    page = <TrainPage key={routeKey} params={params} />;
  } else {
    page = <OpeningsPage params={params} />;
  }

  return (
    <>
      <Header path={path} />
      <main>{page}</main>
    </>
  );
}
