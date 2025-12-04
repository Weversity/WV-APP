import React, { useState, useEffect, useRef } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SupportChatProps {
    visible: boolean;
    onClose: () => void;
    initialEmail: string;
    initialMessage: string;
}

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

const SupportChat: React.FC<SupportChatProps> = ({ visible, onClose, initialEmail, initialMessage }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentMessage, setCurrentMessage] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const getBotResponse = (message: string): string => {
        const lowerCaseMessage = message.toLowerCase();

        if (lowerCaseMessage.includes('billing') || lowerCaseMessage.includes('payment')) {
            return "For billing issues, please check your transaction history in the 'Profile' section. If you need more help, you can ask to 'talk to a support agent'.";
        }
        if (lowerCaseMessage.includes('course') || lowerCaseMessage.includes('enrollment')) {
            return "You can find all your courses in the 'My Courses' tab. For new courses, please check the 'Live' and 'Upcoming' sections.";
        }
        if (lowerCaseMessage.includes('agent') || lowerCaseMessage.includes('human')) {
            return "Connecting you to a support agent... Please wait a moment.";
        }
        if (lowerCaseMessage.includes('thank')) {
            return "You're welcome! Is there anything else I can help with?";
        }

        return `I'm sorry, I don't have information about that. I can help with 'billing', 'course' issues, or I can connect you with a support 'agent'.`;
    };

    const handleSendMessage = () => {
        if (currentMessage.trim() === '') return;

        const userMessage: Message = { id: Date.now().toString(), text: currentMessage, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        
        setTimeout(() => {
            const botResponseText = getBotResponse(currentMessage);
            const botMessage: Message = { id: (Date.now() + 1).toString(), text: botResponseText, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        }, 1000);

        setCurrentMessage('');
    };
    
    useEffect(() => {
        if (visible) {
            // Initialize chat when modal becomes visible
            const firstMessage: Message = { id: Date.now().toString(), text: initialMessage, sender: 'user' };
            const greeting: Message = { 
                id: (Date.now() + 1).toString(), 
                text: `Hi ${initialEmail}! Thanks for reaching out. I've received your message. How can I further assist you today?`, 
                sender: 'bot' 
            };
            setMessages([firstMessage, greeting]);
        }
    }, [visible, initialEmail, initialMessage]);

    useEffect(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const renderChatItem = ({ item }: { item: Message }) => (
        <View 
            style={[
                styles.messageRow, 
                item.sender === 'user' ? styles.userRow : styles.botRow
            ]}
        >
            {item.sender === 'bot' && (
                <Image 
                    source={{ uri: 'https://res.cloudinary.com/dn93gd6yw/image/upload/v1764752399/WeVersity_Logo-T_yluiwx.png' }}
                    style={styles.botAvatar}
                />
            )}
            <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
                <Text style={item.sender === 'user' ? styles.userMessageText : styles.botMessageText}>{item.text}</Text>
            </View>
            {item.sender === 'user' && (
                <Ionicons name="person-circle" size={30} color="#8A2BE2" style={styles.userAvatar} />
            )}
        </View>
    );

    return (
        <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
            <View style={styles.centeredView}>
                <KeyboardAvoidingView 
                    style={styles.modalView} 
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Support Chat</Text>
                        <TouchableOpacity onPress={onClose}>
                           <Ionicons name="close-circle" size={30} color="#ccc" />
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        renderItem={renderChatItem}
                        keyExtractor={(item) => item.id}
                        style={styles.chatList}
                        contentContainerStyle={{ paddingVertical: 10 }}
                    />
                    <View style={styles.chatInputContainer}>
                        <TextInput
                            style={styles.chatInput}
                            value={currentMessage}
                            onChangeText={setCurrentMessage}
                            placeholder="Type a message..."
                        />
                        <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                            <Ionicons name="send" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end', // Aligns modal to the bottom
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        height: '90%',
        width: '100%',
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    chatList: {
        flex: 1,
        paddingHorizontal: 10,
    },
    messageRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 10,
    },
    userRow: {
        justifyContent: 'flex-end',
    },
    botRow: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        borderRadius: 20,
        padding: 12,
        maxWidth: '75%',
    },
    userBubble: {
        backgroundColor: '#8A2BE2',
    },
    botBubble: {
        backgroundColor: '#f2f2f2',
    },
    userMessageText: {
        fontSize: 16,
        color: '#fff',
    },
    botMessageText: {
        fontSize: 16,
        color: '#000',
    },
    botAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginRight: 8,
    },
    userAvatar: {
        marginLeft: 8,
    },
    chatInputContainer: {
        flexDirection: 'row',
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    chatInput: {
        flex: 1,
        backgroundColor: '#f2f2f2',
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 15,
        fontSize: 16,
    },
    sendButton: {
        marginLeft: 10,
        backgroundColor: '#8A2BE2',
        borderRadius: 25,
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default SupportChat;
