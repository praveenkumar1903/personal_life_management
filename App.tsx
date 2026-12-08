import React from 'react';
import { View, Text } from 'react-native';
import './global.css';

const App = () => {
  return (
    <View className="flex-1 items-center justify-center bg-purple-50">
      <Text className="text-4xl font-bold text-purple-600">
        LifeSync
      </Text>

      <Text className="mt-2 text-base text-gray-500">
        Organize your life, one day at a time
      </Text>
    </View>
  );
};

export default App;