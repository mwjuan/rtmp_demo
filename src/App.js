import VideoPlayer from './VideoPlayer';
import './App.css';
import Live from './Live';

function App() {
  let videoJsOptions = {
    autoplay: true,
    language: 'zh-CN',
    controls: true,
    preload: 'auto',
    errorDisplay: true,
    width: 350,
    height: 265,
    controlBar: true,
    userActions: {
      hotkeys: false
    },
    sources: [
      {
        src: 'rtmp://58.200.131.2:1935/livetv/cctv1'
      }
    ]
  };

  // return <VideoPlayer {...videoJsOptions} />
  return <Live liveSteamUri='rtmp://58.200.131.2:1935/livetv/cctv1'/>
}

export default App;
