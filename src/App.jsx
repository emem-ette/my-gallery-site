import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar1";
import Home from "./pages/home1";
import About from "./pages/about1";
import Artists from "./pages/artists/artists1"; // check this path
import SamsonAkinnire from "./pages/artists/samson-akinnire";
import SamsonAkinnireExhibition from "./pages/artists/samson-akinnire-exhibition";
import AgemoFrancis from "./pages/artists/agemo-francis";
import AgemoFrancisExhibition from "./pages/artists/agemoFrancisExhibition"
import AsholasaDaniel from "./pages/artists/asholasa-daniel";
import AsholasaDanielExhibition from "./pages/artists/asholasa-daniel-exhibition"
import MeritBlessingAfegbua from "./pages/artists/merit-blessing";
import MeritBlessingExhibition from "./pages/artists/meritBlessingExhibitions";
import JeffersonJonahan from "./pages/artists/jefferson-jonahan";
import JeffersonJonahanExhibition from "./pages/artists/jefferson-jonahan-exhibition";
import PelumiPonmile from "./pages/artists/pelumi-ponmile";
import PelumiPonmileExhibition from "./pages/artists/pelumi-ponmile-exhibition";
import Exhibitions from "./pages/exhibitions1";
import Contact from "./pages/contact1";
import Shop from "./pages/shop1";
import MusicPlayer from "./pages/MusicPlayer";


function App() {
  return (
    <BrowserRouter>
    *<MusicPlayer /> {/* This will always render */}

      <Navbar />
      <div className="min-h-screen bg-white text-black">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/artists" element={<Artists />} />
           <Route path="/artist/samson-akinnire" element={<SamsonAkinnire />} />
           <Route path="artist/samson-akinnire/exhibition" element = {<SamsonAkinnireExhibition />} />
           <Route path="artist/agemo-francis" element = {<AgemoFrancis />} />
            <Route path="/artist/agemo-francis/exhibition" element={<AgemoFrancisExhibition />}/>
           <Route path="/artist/asholasa-daniel" element={<AsholasaDaniel />} />
           <Route path="/artist/asholasa-daniel/exhibition" element={<AsholasaDanielExhibition />}/>
<Route path="/artist/merit-blessing-afegbua" element={<MeritBlessingAfegbua />} />
<Route path="/artist/merit-blessing-afegbua/exhibition" element={<MeritBlessingExhibition />}/>
 <Route path="/artist/jefferson-jonahan" element={<JeffersonJonahan />} />
<Route path="/artist/jefferson-jonahan/exhibition" element={<JeffersonJonahanExhibition />}/>
<Route path="/artist/pelumi-ponmile" element={<PelumiPonmile />} />
<Route path="/artist/pelumi-ponmile/exhibition" element={<PelumiPonmileExhibition />}/>

          <Route path="/exhibitions" element={<Exhibitions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;