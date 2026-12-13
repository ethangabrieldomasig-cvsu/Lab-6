
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('./assets/profile.png')}
          style={styles.profileImage}
        />

        <Text style={styles.name}>
          Ethan Gabriel M. Domasig
        </Text>

        <Text style={styles.course}>
          BS Information Technology
        </Text>
      </View>

      {/* SCROLLABLE BODY */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <Text style={styles.sectionTitle}>About Me</Text>

        <Text style={styles.bio}>
          Hello! I am an Information Technology student
          at Cavite State University. I am interested in
          learning about programming, web development,
          mobile application development, and modern
          technologies. I enjoy creating applications
          and improving my technical skills through
          different projects and activities.
        </Text>

        <Text style={styles.sectionTitle}>My Hobbies</Text>

        <Text style={styles.hobby}>• Programming</Text>
        <Text style={styles.hobby}>• Playing Online Games</Text>
        <Text style={styles.hobby}>• Watching Movies</Text>
        <Text style={styles.hobby}>• Exploring Technology</Text>
        <Text style={styles.hobby}>• Learning New Skills</Text>

        <Text style={styles.sectionTitle}>
          Online Photo (uri)
        </Text>

        <Image
          source={{
            uri: 'https://picsum.photos/id/64/300/300',
          }}
          style={styles.onlineImage}
        />

        <Text style={styles.caption}>
          Image loaded from an online URL.
        </Text>

        {/* ADDITIONAL CONTENT FOR SCROLLING */}
        <Text style={styles.sectionTitle}>
          My Goals
        </Text>

        <Text style={styles.bio}>
          My goal is to become a skilled IT professional
          and develop useful applications that can help
          people and businesses. I want to continuously
          improve my programming knowledge and gain
          experience in software development.
        </Text>

        <Text style={styles.sectionTitle}>
          Personal Interests
        </Text>

        <Text style={styles.hobby}>• Web Development</Text>
        <Text style={styles.hobby}>• Mobile Development</Text>
        <Text style={styles.hobby}>• UI/UX Design</Text>
        <Text style={styles.hobby}>• Software Development</Text>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 Ethan Gabriel M. Domasig
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginBottom: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },

  course: {
    fontSize: 14,
    color: '#DDDDDD',
  },

  body: {
    flex: 1,
  },

  bodyContent: {
    padding: 18,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 15,
    marginBottom: 10,
  },

  bio: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 23,
    textAlign: 'justify',
  },

  hobby: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 10,
  },

  onlineImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginTop: 5,
  },

  caption: {
    fontSize: 12,
    color: '#777777',
    marginTop: 8,
  },

  footer: {
    backgroundColor: '#333333',
    padding: 18,
    alignItems: 'center',
  },

  footerText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
});
