import React from 'react'
import { View, Text } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient';
import Logo from '../assets/icon.png';
import MaskedView from '@react-native-masked-view/masked-view'
import useTheme from '../hook/ThemeHook';
import { Image } from 'expo-image';

const Header = () => {

    const {colorPalette} = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <LinearGradient
            colors={[colorPalette.gradientColors[0], colorPalette.gradientColors[1]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
                borderRadius: 16,
                padding: 2,
                elevation: 6,
            }}
        >
            <View style={{
                padding: 5,
                backgroundColor: colorPalette.background,
                borderRadius: 14,
            }}>
                <Image
                    source={Logo}
                    style={{ width: 30, height: 30, borderRadius: 5 }}
                    cachePolicy="memory-disk"
                    contentFit="cover"
                />
            </View>
        </LinearGradient>
        <MaskedView
            style={{ marginLeft: 10 }}
            maskElement={
                <Text style={{
                    fontSize: 22,
                    fontWeight: '700',
                    letterSpacing: 0.4,
                    color: 'black'
                }}>
                    Abbo
                </Text>
            }
        >
            <LinearGradient
                colors={[colorPalette.gradientColors[0], colorPalette.gradientColors[1]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
            >
                <Text style={{
                    fontSize: 22,
                    fontWeight: '700',
                    letterSpacing: 0.4,
                    opacity: 0
                }}>
                    Abbo
                </Text>
            </LinearGradient>
        </MaskedView>
    </View>
  )
}

export default Header