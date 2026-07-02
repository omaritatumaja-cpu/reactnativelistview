import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Appearance,
  Platform,
  SafeAreaView,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import { Colors } from '@/constants/Colors';

import {MENU_ITEMS} from '@/constants/Menuitems';
import {MENU_IMAGES} from '@/constants/Menuimages';   
export default function MenuScreen() {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  // bring above defined the styles as function
  const styles = createStyles(theme, colorScheme);

  // define container for the app by using platform
  const Container = Platform.OS === 'web' ? ScrollView : SafeAreaView ;
// define a separate co
const separatorCom=<View  style={styles.separator} />

// define header and footer cos
const headercomp=<Text style={{color:theme.text}}>top of Menu</Text>
const footercomp=<Text>end of Menu</Text>
  return (
    <Container >
      <FlatList
      // adding data from MENU_İTEMS
        data={MENU_ITEMS}
        //keyExtractor is f for to pull data from data item above and its item wiill have its own key this is used when you don't have a proper key in object
        keyExtractor={(item) => item.id.toString()}
        // evoiding scrollbar on mobile device
        showsHorizontalScrollIndicator={false}
        // style our container
        contentContainerStyle={styles.contentContainerStyle}
        // add the separate between items
        ItemSeparatorComponent={separatorCom}
        // flatlist supports also header and footer COS
        ListHeaderComponent={headercomp}
        ListFooterComponent={footercomp}
        // STYLE THOSE 2 COS
        ListHeaderComponentStyle={styles.headercomp}
        ListFooterComponentStyle={styles.footercomp}
        renderItem={({ item }) => (
          <View  style={styles.row}> 
          
          <View style={styles.menuTextRow}>
          {/*items titles */}
            <Text style={[styles.title,styles.description]}>{item.title}</Text>
            {/*items description */}
            <Text style={styles.description}>{item.description}</Text>
          {/* since the id of image starts  from 1 but array id start from o we gonna put minus 1 on each array elt*/}
            
          </View>
          <Image source={MENU_IMAGES[item.id-1]} style={styles.menuImage} />   
          </View>
        )}
      />
    </Container>
  );
};
function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    separator: {
      height: 1,
      backgroundColor: colorScheme === 'dark' ? 'papayawhip' : '#000',
      width: '50%',
      maxWidth: 300,
      marginHorizontal: 'auto',
      marginBottom: 10,
    },

    contentContainerStyle: {
      paddingTop: 10,
      paddingBottom: 20,
      paddingHorizontal: 12,
      backgroundColor: theme.background,
    },

    headercomp: {
      alignSelf: 'center',
      marginVertical: 10,
    },

    footercomp: {
      alignSelf: 'center',
      marginVertical: 10,
    },

    row: {
      flexDirection: 'row',
      justifyContent: 'space-between', // pushes text left, image right
      alignItems: 'center',
      width: '100%',
      maxWidth: 600,
      padding: 10,
      marginBottom: 10,
      borderStyle: 'solid',
      borderColor: colorScheme === 'dark' ? 'papayawhip' : '#000',
      borderWidth: 1,
      borderRadius: 20,
      backgroundColor: theme.background,
      marginHorizontal: 'auto',
    },

    menuTextRow: {
      flex: 1, // text takes remaining space
      paddingRight: 10,
    },

    title: {
      fontSize: 18,
      fontWeight: '600',
      textDecorationLine: 'underline',
      marginBottom: 4,
      color: theme.text,
    },

    description: {
      fontSize: 14,
      color: theme.text,
    },

    menuImage: {
      width: 100,
      height: 100,
      borderRadius: 12,
      resizeMode: 'cover',
    },
  });
}
