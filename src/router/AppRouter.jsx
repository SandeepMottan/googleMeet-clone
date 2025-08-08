
import {Routes, Route} from 'react-router-dom';

import Home from '@/pages/Home';
import Room from '@/pages/Room';
import Meeting from '@/pages/Meeting';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/room/:roomName" element={<Room />} />
      <Route path="/meeting" element={<Meeting />} />
    </Routes>
  );
};

export default AppRouter;