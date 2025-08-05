import { Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const CreateScreen = () => {
  return (
    <SafeAreaView className='flex-1'>
      <Text className='dark:text-white'>Create Screen</Text>
    </SafeAreaView>
  )
}

export default CreateScreen;