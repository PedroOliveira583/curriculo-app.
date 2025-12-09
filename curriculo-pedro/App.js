import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  Linking,
  TouchableOpacity,
  StatusBar 
} from 'react-native';

export default function App() {
  const handlePress = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Image 
            source={require('./assets/pedro.jpeg')}
            style={styles.profileImage}
          />
          <Text style={styles.name}>Pedro Menezes</Text>
          <Text style={styles.title}>Front-end Developer</Text>
          <Text style={styles.subtitle}>Apaixonado por UI/UX</Text>
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contato</Text>
          <View style={styles.divider} />
          
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => handlePress('tel:+5581963017117')}
          >
            <Text style={styles.contactLabel}>Telefone</Text>
            <Text style={styles.contactValue}>+55 81 9630-1717</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => handlePress('https://github.com/PedroOliveira583')}
          >
            <Text style={styles.contactLabel}>GitHub</Text>
            <Text style={styles.contactValue}>PedroOliveira583</Text>
          </TouchableOpacity>
        </View>

        {/* Skills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Habilidades</Text>
          <View style={styles.divider} />
          
          <View style={styles.skillsGrid}>
            <View style={styles.skillItem}>
              <Text style={styles.skillText}>JavaScript</Text>
            </View>
            <View style={styles.skillItem}>
              <Text style={styles.skillText}>HTML</Text>
            </View>
            <View style={styles.skillItem}>
              <Text style={styles.skillText}>CSS</Text>
            </View>
            <View style={styles.skillItem}>
              <Text style={styles.skillText}>React Native</Text>
            </View>
          </View>
        </View>

        {/* Experience Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experiência</Text>
          <View style={styles.divider} />
          
          <View style={styles.experienceItem}>
            <Text style={styles.experienceRole}>Jovem Aprendiz</Text>
            <Text style={styles.experienceCompany}>Casas José Araújo</Text>
            <Text style={styles.experienceDescription}>
              Desenvolvimento e aprendizado em tecnologias front-end, 
              com foco em criar experiências de usuário excepcionais.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Desenvolvido com React Native
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 24,
    borderWidth: 3,
    borderColor: '#E82127',
  },
  name: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#E82127',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '300',
    color: '#A0A0A0',
    fontStyle: 'italic',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  divider: {
    height: 1,
    backgroundColor: '#333333',
    marginBottom: 20,
  },
  contactItem: {
    marginBottom: 20,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A0A0A0',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  skillItem: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    margin: 6,
  },
  skillText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  experienceItem: {
    marginBottom: 24,
  },
  experienceRole: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  experienceCompany: {
    fontSize: 16,
    fontWeight: '500',
    color: '#E82127',
    marginBottom: 12,
  },
  experienceDescription: {
    fontSize: 15,
    fontWeight: '300',
    color: '#A0A0A0',
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '300',
    color: '#666666',
  },
});
