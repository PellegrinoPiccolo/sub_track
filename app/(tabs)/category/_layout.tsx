import React from 'react'
import useTheme from '../../../hook/ThemeHook';
import { Platform, Pressable, View } from 'react-native';
import Menu from '../../../assets/icons/menu.svg';
import useMenu from '../../../hook/MenuHook';
import StackHeader from '../../../components/StackHeader';
import { useTranslation } from 'react-i18next';

const _layout = () => {

    const {colorPalette} = useTheme();
    const menu = useMenu();
        const {t} = useTranslation();

  return (
    <StackHeader name="index" title={t('tabBar.categories', 'Categories')} headerRight={
        <Pressable onPress={() => menu.openMenu()}>
          <View style={{ paddingHorizontal: 10, paddingVertical: Platform.OS === 'android' ? 10 : 6, backgroundColor: Platform.OS === 'android' ? colorPalette.backgroundSecondary : 'transparent', borderRadius: 10 }}>
            <Menu width={20} height={20} fill={colorPalette.text} />
          </View>
        </Pressable>
      } />
  )
}

export default _layout