import React, { useEffect } from 'react'
import { SplashScreen } from 'expo-router'
import useTheme from '../../hook/ThemeHook'
import useSubs from '../../hook/SubsHook'
import { useTranslation } from 'react-i18next'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { NativeTabs, Icon, Label, VectorIcon } from 'expo-router/unstable-native-tabs'

const _layout = () => {

  const {t} = useTranslation();

  SplashScreen.preventAutoHideAsync();

  const {colorPalette, loadingTheme} = useTheme();
  const {loadingSubs} = useSubs();

  const getVariables = async () => {
    if(!loadingTheme && !loadingSubs) {
      await SplashScreen.hideAsync();
    }
  }

  useEffect(() => {
    getVariables();
  }, [loadingTheme, loadingSubs])

  return (
    <NativeTabs
      backgroundColor={colorPalette.background}
      labelStyle={{ color: colorPalette.textSecondary }}
      iconColor={{ default: colorPalette.textSecondary }}
      indicatorColor={colorPalette.indicator}
      labelVisibilityMode="labeled"
    >
      <NativeTabs.Trigger
        name="home"
        options={{
          selectedIconColor: colorPalette.primary,
          selectedLabelStyle: { color: colorPalette.primary },
        }}
      >
        <Icon src={{
          default: <VectorIcon family={MaterialCommunityIcons} name="home-outline" />,
          selected: <VectorIcon family={MaterialCommunityIcons} name="home" />,
        }} />
        <Label>{t('tabBar.home')}</Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger
        name="wallet"
        options={{
          selectedIconColor: colorPalette.tertiary,
          selectedLabelStyle: { color: colorPalette.tertiary },
        }}
      >
        <Icon src={{
          default: <VectorIcon family={MaterialCommunityIcons} name="wallet-outline" />,
          selected: <VectorIcon family={MaterialCommunityIcons} name="wallet" />,
        }} />
        <Label>{t('tabBar.wallet')}</Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger
        name="calendar"
        options={{
          selectedIconColor: colorPalette.quartary,
          selectedLabelStyle: { color: colorPalette.quartary },
        }}
      >
        <Icon src={{
          default: <VectorIcon family={MaterialCommunityIcons} name="calendar-today" />,
          selected: <VectorIcon family={MaterialCommunityIcons} name="calendar-today" />,
        }} />
        <Label>{t('tabBar.calendar')}</Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger
        name="category"
        options={{
          selectedIconColor: colorPalette.secondary,
          selectedLabelStyle: { color: colorPalette.secondary },
        }}
      >
        <Icon src={{
          default: <VectorIcon family={MaterialCommunityIcons} name="chart-bar" />,
          selected: <VectorIcon family={MaterialCommunityIcons} name="chart-bar" />,
        }} />
        <Label>{t('tabBar.categories')}</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}

export default _layout
