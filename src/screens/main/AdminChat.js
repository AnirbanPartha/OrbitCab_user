import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import socket from '../../../socket';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import BackButton from '../../components/BackButton';
import normalize from '../../utils/helpers/normalize';
// import {KeyboardAvoidingView} from 'react-native-keyboard-controller';
export default function AdminChat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [room, setRoom] = useState('');
  const postReducer = useSelector(state => state.ProfileReducer);
  function isEmpty(item) {
    if (item == '' || item == null || item == undefined) return true;
    return false;
  }
  useEffect(() => {
    CallFunction();
  }, []);
  const CallFunction = async () => {
    console.log('ROOM NAME PRESENT: ', await AsyncStorage?.getItem('ROOMNAME'));
    if (isEmpty(await AsyncStorage?.getItem('ROOMNAME'))) {
      socket.emit('create room', postReducer?.getUserDetailRes?.id);
      socket.on('room created', async roomN => {
        console.log('roomNroomNAME:  ', roomN);
        setRoom(roomN);

        await AsyncStorage.setItem(
          'ROOMNAME',
          'room-1-' + postReducer?.getUserDetailRes?.id,
        );
      });
      socket.on('chat message', msg => {
        console.log('6161616161---------------->', msg);
        setMessages(prevMessages => [...prevMessages, msg]);
      });
    } else {
      console.log('ROOM NAME: ', await AsyncStorage?.getItem('ROOMNAME'));
      console.log('SOCKET DATA DISPLAY: ', socket);
      socket.emit('join room', 'room-1-' + postReducer?.getUserDetailRes?.id);

      socket.on('previous messages', messages => {
        console.log('555555----------->', messages);
        // Display previous messages in the chat interface
        setMessages(messages);
      });
      socket.on('chat message', msg => {
        console.log('6262626262---------------->', msg);
        setMessages(prevMessages => [...prevMessages, msg]);
      });
    }
  };
  socket.on('previous messages', messages => {
    console.log('555555----------->', messages);
    // Display previous messages in the chat interface
    setMessages(messages);
  });
  const sendMessage = () => {
    if (message.trim()) {
      console.log(message, room);
      socket.emit('chat message', {
        roomName: 'room-1-' + postReducer?.getUserDetailRes?.id,
        message: message,
      });
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.containerm}>
      <BackButton />
      {/* <ScrollView style={{flex: 1}}> */}
      <KeyboardAvoidingView behavior={'padding'} style={{flex: 1}}>
        <View style={styles.container}>
          <FlatList
            showsVerticalScrollIndicator={false}
            // initialScrollIndex={messages?.length - 1}
            // initialScrollIndex={1}
            data={messages}
            renderItem={({item, index}) => {
              return (
                <View style={styles.message}>
                  <Text
                    style={{
                      textAlign: item?.user == 'Admin' ? 'left' : 'right',
                    }}>
                    {item?.message}
                  </Text>
                </View>
              );
            }}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={message}
            onChangeText={item => {
              setMessage(item);
            }}
            placeholder="Type a message"
          />
          <Button title="Send" onPress={sendMessage} />
        </View>
      </KeyboardAvoidingView>
      {/* </ScrollView> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerm: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  message: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(40),
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    color: '#000',
  },
});
