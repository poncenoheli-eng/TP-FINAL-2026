import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen/ContactDetailScreen'
import ContactProfileScreen from './Screens/ContactProfileScreen/ContactProfileScreen'
import NewContactScreen from './Screens/NewContactScreen/NewContactScreen'
import NotContactSelected from './Components/NotContactSelected/NotContactSelected'
import WorkInProgressScreen from './Screens/WorkInProgressScreen/WorkInProgressScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<HomeScreen />}>
        <Route index element={<NotContactSelected />} />
        <Route path='home' element={<NotContactSelected />} />
        <Route path='new-contact' element={<NewContactScreen />} />
        <Route path='feature/:feature_id' element={<WorkInProgressScreen />} />

        <Route element={<ContactDetailContextProvider />}>
          <Route
            path='contact/:contact_id'
            element={<ContactDetailScreen />}
          />
          <Route
            path='contact/:contact_id/profile'
            element={<ContactProfileScreen />}
          />
        </Route>
      </Route>

      <Route path='/login' element={<LoginScreen />} />
      <Route path='/register' element={<RegisterScreen />} />
      <Route path='*' element={<NotFoundScreen />} />
    </Routes>
  )
}
