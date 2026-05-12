import logo from './logo.svg';
import './App.css';


import { Route, Routes } from 'react-router-dom';
import { UserRegi } from './Components/UserRegi';
import { UserLogin } from './Components/UserLogin';
import { DoctorDasboard } from './Components/Doctor/DoctorDasboard';
import { PatientDashboard } from './Components/Patient/PatientDashboard';
import { DoctorList } from './Components/Doctor/DoctorList';
import { Ods } from './OdsComponents/Ods';
import { About1 } from './Pages/About1';
import { Service1 } from './Pages/Service1';
import { Appointment1 } from './Pages/Appointment1';
import { Feature1 } from './Pages/DropdownPages.js/Feature1';
import { Team1 } from './Pages/DropdownPages.js/Team1';
import { Testimonial1 } from './Pages/DropdownPages.js/Testimonial1';
import { Error } from './Pages/DropdownPages.js/404';
import { PatientProfile } from './Components/Patient/PatientProfile';
import { FindDoc } from './Components/Patient/FindDoc';
import { DocProfile } from './Components/Doctor/DocProfile';
import { ViewDoctorProfile } from './Components/Doctor/ViewDoctorProfile';
import ProtectedRoutes from './ProtectedRoutes';
import { ClinicForm } from './Components/Clinic/ClinicForm';
import { AdminDash } from './Components/Admin/AdminDash';
import { Appoint } from './Components/Patient/Appoint'
import { DocAppoints } from './Components/Doctor/DocAppoints';


function App() {
  return (
    <div className="App">

      <Routes>
 
        <Route path='/' element={<Ods />} />
        <Route path='/userRegi' element={<UserRegi />} />
        <Route path='/userLogin' element={<UserLogin />} />
        <Route path='/docdas' element={<DoctorDasboard />} />
        <Route path='/paidas' element={<PatientDashboard/>} />
        <Route path='/docList' element={<DoctorList />} />
        <Route path='/admindas' element={<AdminDash />} />

        
        <Route path='/about' element={<About1 />} />
        {/* <Route path='/home' element={<Home />} /> */}
        <Route path='/service' element={<Service1 />} />
        
        
        <Route path='/feature' element={<Feature1/>}/>
        <Route path='/appointment' element={<Appointment1/>}/>
        <Route path='/team' element={<Team1/>}/>
        <Route path='/testimonial' element={<Testimonial1/>}/>
        <Route path="/*" element={<h1>404 :- Page Not Found</h1>}/>
        <Route path='/error' element={<Error/>}/>
        <Route path='/patientprofile' element={<PatientProfile/>}/>
        <Route path='/findDoc' element={<FindDoc/>}/>
        <Route path='/docProfile' element={<DocProfile/>}/>
        <Route path='/viewprofile/:id' element={<ViewDoctorProfile/>}></Route>
        <Route path='/addclinic' element={<ClinicForm/>}/>

        <Route element={<ProtectedRoutes/>}>
        <Route path='/appoint' element={<Appoint/>}/>
        </Route>

        <Route path='/admindas' element={<AdminDash/>}/>
        <Route path='/myappoints/:id' element={<DocAppoints/>}/>


      </Routes>

      {/* <ImageCarousel images={images}/> */}
    </div>
  );
}

export default App;
