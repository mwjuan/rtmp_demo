import React, { Component, useEffect, useRef } from 'react';

function Live(props) {
    const objectRef = useRef();
    useEffect(() => {
        objectRef.current.removeChild(document.getElementById('SampleMediaPlayback'))
        let embebNode = document.createElement('embed');
        embebNode.setAttribute('id', 'SampleMediaPlayback')
        embebNode.setAttribute('width', '1280')
        embebNode.setAttribute('height', '720')
        embebNode.setAttribute('type', 'application/x-shockwave-flash')
        embebNode.setAttribute('src', 'swfs/SampleMediaPlayback.swf')
        embebNode.setAttribute('quality', 'high')
        embebNode.setAttribute('allowFullScreen', true)
        embebNode.setAttribute('bgcolor', '#000000')
        embebNode.setAttribute('pluginspage', 'http://www.adobe.com/go/getflashplayer')
        embebNode.setAttribute('flashvars', `&src=${props.liveSteamUri}&autoHideControlBar=true&streamType=live&autoPlay=true&verbose=true`)
        objectRef.current.appendChild(embebNode);
    }, [props.liveSteamUri])

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
            <object ref={objectRef} name='SampleMediaPlayback' type='application/x-shockwave-flash'
                classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'>
                <param name='movie' value='swfs/SampleMediaPlayback.swf' />
                <param name='quality' value='high' />
                <param name='bgcolor' value='#000000' />
                <param name='allowfullscreen' value='true' />
                <param name='flashvars'
                    value={`&src=${props.liveSteamUri}&autoHideControlBar=true&streamType=live&autoPlay=true&verbose=true`} />
                <embed width="1280" height="720" src='swfs/SampleMediaPlayback.swf' id='SampleMediaPlayback' quality='high'
                    bgcolor='#000000' name='SampleMediaPlayback' allowfullscreen='true'
                    pluginspage='http://www.adobe.com/go/getflashplayer'
                    flashvars={`&src=${props.liveSteamUri}&autoHideControlBar=true&streamType=live&autoPlay=true&verbose=true`}
                    type='application/x-shockwave-flash'></embed>
            </object>
        </div>
    )
}

let hoc = (WrappedComponent) => {
    return class EnhancedComponent extends Component {
        constructor(props) {
            super(props);
            this.state = {
                liveSteamUri: this.props.liveSteamUri
            }
        }

        componentWillReceiveProps(next) {
            if (next.liveSteamUri !== this.props.liveSteamUri) {
                this.setState({ liveSteamUri: next.liveSteamUri })
            }
        }
        render() {
            return <WrappedComponent
                liveSteamUri={this.state.liveSteamUri}
            />
        }
    }
}

export default hoc(Live);