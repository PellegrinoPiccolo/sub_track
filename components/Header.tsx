import React from 'react'
import { View, Text, Platform } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient';
import Logo from '../assets/icon.png';
import MaskedView from '@react-native-masked-view/masked-view'
import useTheme from '../hook/ThemeHook';
import { Image } from 'expo-image';

const Header = () => {

    const {colorPalette} = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{
            shadowColor: colorPalette.primary,
            shadowOffset: {
                width: 0,
                height: 3,
            },
            shadowOpacity: 0.27,
            shadowRadius: 4.65,
            elevation: 6,
            backgroundColor: 'transparent',
            borderRadius: 19,
        }}>
            <LinearGradient
                colors={[colorPalette.gradientColors[0], colorPalette.gradientColors[1]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ 
                    borderWidth: 2, 
                    borderColor: 'transparent', 
                    borderRadius: 19,
                    backgroundColor: colorPalette.background
                }}
            >
                <View style={{
                    padding: 5, 
                    backgroundColor: colorPalette.background, 
                    borderRadius: 15, 
                    margin: Platform.OS === 'ios' ? 1 : 3
                }}>
                    <Image
                        source={Logo}
                        style={{ width: 30, height: 30, borderRadius: 5 }}
                        cachePolicy="memory-disk"   // cache in memoria + disco
                        contentFit="cover"
                    />
                </View>
            </LinearGradient>
        </View>
        <MaskedView
        style={{ marginLeft: 10 }}
        maskElement={
            <Text style={{
                fontSize: 20,
                fontWeight: 'normal',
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
                fontSize: 20,
                fontWeight: 'normal',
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