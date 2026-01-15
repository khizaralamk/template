import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';

const SecondScreenForOnboarding = () => {
  const navigation = useNavigation<Navigation>();
  return (
    <SafeAreaView>
      <Text>SecondScreenForOnboarding</Text>
      <Button title="Previous" onPress={() => navigation.navigate('FirstScreenForOnboarding')} />
      <Button title="Next" onPress={() => navigation.navigate('ThirdScreenForOnboarding')} />
    </SafeAreaView>
  )
}

export default SecondScreenForOnboarding

const styles = StyleSheet.create({})