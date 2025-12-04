import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import { Ionicons } from '@expo/vector-icons';

const AuthForm: React.FC = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const phoneInput = useRef<PhoneInput>(null);

    // Common state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Sign-up specific state
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [userName, setUserName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<'student' | 'instructor'>('student');

    const renderSignInForm = () => (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Sign In</Text>
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#666" />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#666" />
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsSignUp(true)}>
                <Text style={styles.toggleText}>Don't have an account? <Text style={{fontWeight: 'bold'}}>Sign Up</Text></Text>
            </TouchableOpacity>
        </View>
    );

    const renderSignUpForm = () => (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Create Account</Text>
            <View style={styles.row}>
                <TextInput style={[styles.input, styles.halfInput]} placeholder="First Name" value={firstName} onChangeText={setFirstName} placeholderTextColor="#666" />
                <TextInput style={[styles.input, styles.halfInput]} placeholder="Last Name" value={lastName} onChangeText={setLastName} placeholderTextColor="#666" />
            </View>
            <TextInput style={styles.input} placeholder="Username" value={userName} onChangeText={setUserName} autoCapitalize="none" placeholderTextColor="#666" />
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#666" />
            <PhoneInput
                ref={phoneInput}
                defaultValue={phoneNumber}
                defaultCode="US"
                layout="first"
                onChangeFormattedText={(text) => setPhoneNumber(text)}
                containerStyle={styles.phoneInputContainer}
                textContainerStyle={styles.phoneInputTextContainer}
                flagButtonStyle={styles.phoneInputFlagButton} // Added specific style for flag button
                countryPickerButtonStyle={styles.phoneInputCountryPickerButton} // Added specific style for country picker button
                withDarkTheme={false}
                withShadow
                autoFocus={false}
            />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#666" />
            <TextInput style={styles.input} placeholder="Re-enter Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry placeholderTextColor="#666" />
            <Text style={styles.roleTitle}>Join as a:</Text>
            <View style={styles.roleContainer}>
                <TouchableOpacity style={[styles.roleButton, role === 'student' && styles.roleButtonActive]} onPress={() => setRole('student')}>
                    <Ionicons name={role === 'student' ? 'school' : 'school-outline'} size={24} color={role === 'student' ? '#fff' : '#8A2BE2'} />
                    <Text style={[styles.roleText, role === 'student' && styles.roleTextActive]}>Student</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.roleButton, role === 'instructor' && styles.roleButtonActive]} onPress={() => setRole('instructor')}>
                    <Ionicons name={role === 'instructor' ? 'briefcase' : 'briefcase-outline'} size={24} color={role === 'instructor' ? '#fff' : '#8A2BE2'} />
                    <Text style={[styles.roleText, role === 'instructor' && styles.roleTextActive]}>Instructor</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsSignUp(false)}>
                <Text style={styles.toggleText}>Already have an account? <Text style={{fontWeight: 'bold'}}>Sign In</Text></Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {isSignUp ? renderSignUpForm() : renderSignInForm()}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    formContainer: {
        width: '100%',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        backgroundColor: '#f2f2f2',
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        marginBottom: 15,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfInput: {
        width: '48%',
    },
    phoneInputContainer: {
        width: '100%',
        height: 60,
        marginBottom: 15,
        backgroundColor: '#f2f2f2',
        borderRadius: 10,
        alignItems: 'center', // Align items for vertical centering
        justifyContent: 'center', // Center content horizontally
    },
    phoneInputTextContainer: {
        backgroundColor: 'transparent',
        paddingVertical: 0,
        height: '100%', // Ensure it takes full height of container
        borderRadius: 10,
        color: '#333', // Ensure text color is visible
    },
    phoneInputFlagButton: {
        // Styles for the flag itself (and its container within the input)
        marginLeft: 8, // Add some margin to separate from the border
        marginRight: 8, // Space between flag and dropdown
        justifyContent: 'center',
    },
    phoneInputCountryPickerButton: {
        // Styles for the button that opens the country picker
        backgroundColor: 'transparent',
        height: '100%', // Ensure it takes full height
        justifyContent: 'center',
        paddingLeft: 0, // No extra padding here
        paddingRight: 0,
    },
    roleTitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 10,
    },
    roleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    roleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: '#8A2BE2',
        borderRadius: 20,
    },
    roleButtonActive: {
        backgroundColor: '#8A2BE2',
    },
    roleText: {
        marginLeft: 8,
        fontSize: 16,
        color: '#8A2BE2',
    },
    roleTextActive: {
        color: '#fff',
    },
    button: {
        width: '100%',
        backgroundColor: '#8A2BE2',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    toggleText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#666',
    },
});

export default AuthForm;
