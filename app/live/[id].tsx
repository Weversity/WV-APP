import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';

const LiveClassScreen = () => {
  const { id } = useLocalSearchParams();
  const video = React.useRef(null);

  const renderActionButton = (iconName: keyof typeof Ionicons.glyphMap, label: string) => (
    <TouchableOpacity style={styles.actionButton}>
      <Ionicons name={iconName} size={35} color="white" />
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Video
        ref={video}
        style={styles.video}
        source={{
          uri: 'https://thetestdata.com/video/1080p/mp4/Pexels-Videos-2795744.mp4',
        }}
        isMuted
        shouldPlay
        isLooping
        resizeMode="cover"
      />
      <View style={styles.overlay}>
        <SafeAreaView style={styles.contentContainer}>
          <View style={styles.userInfo}>
              <Text style={styles.userName}>Coach Name</Text>
              <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followButtonText}>Follow</Text>
              </TouchableOpacity>
          </View>
          <View style={styles.rightActions}>
            {renderActionButton('person-add-outline', 'Follow')}
            {renderActionButton('heart-outline', '12.3k')}
            {renderActionButton('chatbubble-ellipses-outline', '1.2k')}
            {renderActionButton('bookmark-outline', '456')}
            {renderActionButton('share-social-outline', 'Share')}
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)', // Slight dark overlay for readability
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end', // Aligns content to the bottom
    padding: 15,
  },
  rightActions: {
    position: 'absolute',
    right: 10,
    bottom: 20,
    alignItems: 'center',
    gap: 25,
  },
actionButton: {
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
},
  actionLabel: {
    color: 'white',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  userInfo: {
    position: 'absolute',
    bottom: 20,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 1,
  },
  followButton: {
    backgroundColor: '#8A2BE2',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 10,
  },
  followButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default LiveClassScreen;
