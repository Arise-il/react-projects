import { Header } from '../components/Header'
import './NotFoundPage.css'

export function NotFoundPage({cart}){
  return (
    <>
      <title>404 (Not Found)</title>

      <Header cart={cart} />

      <div className="page-not-found"><p>Page not found</p></div>
      ilyas
    </>
  );
}