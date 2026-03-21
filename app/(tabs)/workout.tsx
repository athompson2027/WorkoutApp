"use client"
import React, { useState, useEffect, useRef  } from 'react';
import axios from 'axios';
import { Platform, StyleSheet, Dimensions, View, TouchableOpacity, Text } from 'react-native';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alignContent, borderColor, color, flex, margin, padding } from '@mui/system';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useTheme } from '@mui/material/styles';



import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import HikingIcon from '@mui/icons-material/Hiking';

export default function WorkoutTab() {
  const [running, setRunning] = useState(true);
  const [biking, setBiking] = useState(false);
  const [hiking, setHiking] = useState(false);
  const [start, setStart] = useState(false);

  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);

  const [l, setL] = useState([]);
  const [time, setTime] = useState(0);
  const [hour, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [ms, setMs] = useState(0);
  const id = useRef(0);
  
  const theme = useTheme();
    // const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');


  function run(){
    setRunning(true);
    setBiking(false);
    setHiking(false);
  }

  function bike(){
    setRunning(false);
    setBiking(true);
    setHiking(false);
  }

  function hike(){
    setRunning(false);
    setBiking(false);
    setHiking(true);
  }

  function startStopwatch(){

    startTimeRef.current = Date.now() - time;

    intervalRef.current = setInterval(() => {

      setTime((Date.now() - startTimeRef.current));

    }, 10);
    
    setStart(true);
  }

  function stopStopwatch(){
    clearInterval(intervalRef.current);
    setStart(false);
  }

  function deleteLap(key){

    setL(l.filter((l) => l.id !== key));

  }

  const lapStopwatch = () => {
    id.current++;
    setL(l => [...l, {id: id.current, hour: hour, minutes: minutes, seconds: seconds, ms: ms}]);
    console.log(l);

  }

  

  useEffect (() =>  {
        setHours(Math.floor(time / 3600000));

        setMinutes(Math.floor((time % 360000) / 60000));

        setSeconds(Math.floor((time % 60000) / 1000));

        setMs(time % 1000);

 

    }, [time]);

    

  // useEffect(() => {
  //   document.body.style.setProperty('--primary-main-color', theme.palette.primary.main);
  // }, [theme]);

  return (



    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        running ? 
          <View> 
            <DirectionsRunIcon sx={{ fontSize: '17rem'}}></DirectionsRunIcon>
          </View>
                
        :
        biking ?
          <View> 
            <DirectionsBikeIcon sx={{ fontSize: '17rem'}}></DirectionsBikeIcon>
          </View>
                
        :
          <View>
            <HikingIcon sx={{ fontSize: '17rem'}}> </HikingIcon>
          </View>


      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded, fontSize:40}}>
          Workout 
        </ThemedText>
      </ThemedView>

      <TouchableOpacity onPress={run}><ThemedText style={styles.medium}>Running Exercise</ThemedText></TouchableOpacity>
      <TouchableOpacity onPress={bike}><ThemedText style={styles.medium}>Biking Exercise</ThemedText></TouchableOpacity>
      <TouchableOpacity onPress={hike}><ThemedText style={styles.medium}>Hiking Exercise</ThemedText></TouchableOpacity>
      {
        start ?

        <View>
          <TouchableOpacity onPress={stopStopwatch}><ThemedText style={styles.medium}>Pause</ThemedText></TouchableOpacity>
          <TouchableOpacity onPress={lapStopwatch}>
            <Text>Make Laps</Text>
          </TouchableOpacity>
        </View>

        : 
        
        <View>
          <TouchableOpacity onPress={startStopwatch}><ThemedText style={styles.medium}>Start</ThemedText></TouchableOpacity>
        </View>

      }
      
      <ThemedText style={styles.cardTitle}>Timer:</ThemedText>
      {start ?
      <View>
        <ThemedText style={styles.timerTime}>{hour.toString().padStart(2, '0')} : {minutes.toString().padStart(2, '0')} : {seconds.toString().padStart(2, '0')} : {ms.toString().padStart(3, '0')}</ThemedText>          
      </View>
      :
      <View>
        <ThemedText style={styles.timerTime}>{hour.toString().padStart(2, '0')} : {minutes.toString().padStart(2, '0')} : {seconds.toString().padStart(2, '0')} : {ms.toString().padStart(3, '0')}</ThemedText>          
      </View>
      }

      <View>
      {l.map((lap) => (
        <View key={lap.id}>
          <ThemedText style={[styles.card, styles.small]}>
            {lap.hour.toString().padStart(2, '0')}
            :
            {lap.minutes.toString().padStart(2, '0')}
            :
            {lap.seconds.toString().padStart(2, '0')}
            :
            {lap.ms.toString().padStart(3, '0')}
          </ThemedText>
          <TouchableOpacity onPress={() => deleteLap(lap.id)}><ThemedText>Delete</ThemedText></TouchableOpacity>
        </View>

        ))
      }
      </View>

      <ThemedText style={styles.cardTitle}>Distance:</ThemedText>
      <ThemedText style={styles.card}>Some miles or km</ThemedText>
      <ThemedText style={styles.progressBarFill}>Goal - Some Percent Done</ThemedText>
      
      
      
      
      
      {/* {Platform.select({
          ios: (
            <ThemedText>
              The <ThemedText type="defaultSemiBold">components/ParallaxScrollView.tsx</ThemedText>{' '}
              component provides a parallax effect for the header image.
            </ThemedText>
          ),
        })} */}

        {/* <Image
          source={('@/assets/images/react-logo.png')}
          style={{ width: 100, height: 100, alignSelf: 'center' }}
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink> */}

        {/* <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink> */}

        {/* <Collapsible title="Android, iOS, and web support">
          <ThemedText>
            You can open this project on Android, iOS, and the web. To open the web version, press{' '}
            <ThemedText type="defaultSemiBold">w</ThemedText> in the terminal running this project.
          </ThemedText>
        </Collapsible> */}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 40,
  }, large: {
    fontSize: 40,
    fontWeight: '700',
  }, medium: {
    fontSize: 30,
    fontWeight: '500',
  },small: {
    fontSize: 20,
    fontWeight: '300',
  }, left: {
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
  }, right: {
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  }, center: {
    justifyContent: 'center',
    alignItems: 'center',
  }, row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }, card: {
    backgroundColor: '#FFFFFF',
    color: 'black',
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 5,
  }, progressBarFill: {
    display: 'flex',
    height: '100%',
    backgroundColor: '#26993f',
    borderRadius: 10,
    justifyContent: 'center',
  }, timerTime: {
    fontSize: 20,
    fontWeight: '300',
    flexGrow: 10,
    padding: 20
  },
});
