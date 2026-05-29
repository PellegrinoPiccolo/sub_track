import React, { useCallback } from 'react'
import useTheme from '../hook/ThemeHook';
import { Stack } from 'expo-router';
import { Platform, Pressable, View } from 'react-native';
import Header from './Header';


interface StackHeaderProps {
    name: string;
    title: string;
    headerRight?: React.ReactNode;
}

const StackHeader = ({name, title, headerRight}: StackHeaderProps) => {

    const {colorPalette} = useTheme();

    const renderHeaderLeft = useCallback(() => (
      <Header colorPalette={colorPalette} />
    ), [colorPalette]);


  return (
    <Stack initialRouteName={name} screenOptions={{
        contentStyle: {
        backgroundColor: colorPalette.background,
        },
    }}>
      <Stack.Screen name={name} 
        options={{
            title: Platform.OS === 'android' ? '' : title,
            headerLargeTitle: true,
            headerStyle: {
              backgroundColor: Platform.OS === 'android' ? colorPalette.background : 'transparent',
            },
            headerTintColor: colorPalette.text,
            headerLargeTitleStyle: {
              color: colorPalette.text,
            },
            headerRight: () => headerRight,
            ...(Platform.OS === 'android' ? {
              headerLeft: renderHeaderLeft
            } : {})
          }}
        />
    </Stack>
  )
}

export default StackHeader