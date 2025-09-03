
import { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Spinner from './views/spinner/Spinner.jsx';
import './utils/i18n.js';
import { CustomizerContextProvider } from './context/CustomizerContext.jsx'


async function deferRender() {
  const { worker } = await import("./api/mocks/browser.js");
  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

deferRender().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(

    <CustomizerContextProvider>
      <Suspense fallback={<Spinner />}>
        <App />
      </Suspense>
    </CustomizerContextProvider>


  )
})
