import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { hideAsync } from 'expo-splash-screen';

type Props = {
    onComplete: (status: boolean) => void;
}

export function Splash({ onComplete }: Props) {
    // 1. Criamos o player usando o hook do expo-video
    const player = useVideoPlayer(require('../../assets/logo.mp4'), (player) => {
        player.loop = false; // Equivalente ao isLooping={false}
        player.play();       // Equivalente ao shouldPlay={true}
    });

    // 2. Ouvinte para saber quando o vídeo terminou (didJustFinish)
    useEffect(() => {
        const subscription = player.addListener('playToEnd', () => {
            onComplete(true);
        });

        return () => {
            subscription.remove();
        };
    }, [player, onComplete]);

    // 3. Ouvinte para saber quando o vídeo está pronto para tocar (isLoaded)
    useEffect(() => {
        const subscription = player.addListener('statusChange', (payload) => {
            if (payload.status === 'readyToPlay') {
                hideAsync();
            }
        });

        // Caso o vídeo carregue muito rápido antes do ouvinte ser registrado
        if (player.status === 'readyToPlay') {
            hideAsync();
        }

        return () => {
            subscription.remove();
        };
    }, [player]);

    return (
        <VideoView
            style={StyleSheet.absoluteFill}
            player={player}
            contentFit="cover" // Substitui o antigo resizeMode={ResizeMode.COVER}
            nativeControls={false} // Esconde os controles nativos de play/pause
        />
    );
}