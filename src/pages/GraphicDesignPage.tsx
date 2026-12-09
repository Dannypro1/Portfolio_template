import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../App.css';
import GraphicDesign from '../component/GraphicDesign';

const GraphicDesignPage = () => {
  const { hash } = useLocation();

  // Client-side navigation keeps the previous page's scroll position and ignores #hash,
  // so jump to the requested gallery (e.g. #logos) or to the top.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <div>
      <GraphicDesign />
    </div>
  );
};

export default GraphicDesignPage;
