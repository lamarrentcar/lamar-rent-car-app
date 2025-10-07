import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  FlatList,
  Modal,
  Alert,
  Linking,
} from 'react-native';

// Données des voitures Lamar Rent Car
const LAMAR_CARS = [
  {
    id: '1',
    name: 'Renault Clio 5',
    color: 'Bleu',
    year: '2024',
    type: 'Compacte',
    price: 250,
    image: require('./assets/cars/renault_clio_bleu.jpeg'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
  {
    id: '2',
    name: 'Renault Clio 5',
    color: 'Gris',
    year: '2024',
    type: 'Compacte',
    price: 250,
    image: require('./assets/cars/renault_clio_gris.jpeg'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
  {
    id: '3',
    name: 'Peugeot 208',
    color: 'Gris',
    year: '2025',
    type: 'Compacte',
    price: 300,
    image: require('./assets/cars/peugeot_208_gris.jpeg'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
  {
    id: '4',
    name: 'Peugeot 208',
    color: 'Noir',
    year: '2025',
    type: 'Compacte',
    price: 300,
    image: require('./assets/cars/peugeot_208_noir.jpeg'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
  {
    id: '5',
    name: 'Opel Corsa',
    color: 'Gris',
    year: '2024',
    type: 'Compacte',
    price: 250,
    image: require('./assets/cars/opel_corsa.jpeg'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
  {
    id: '6',
    name: 'Dacia Sandero',
    color: 'Noir',
    year: '2024',
    type: 'Compacte',
    price: 250,
    image: require('./assets/cars/dacia_sandero.png'),
    seats: 5,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    available: true,
  },
];

// Traductions
const translations = {
  ar: {
    appTitle: 'لمار لكراء السيارات',
    appSubtitle: 'اختر السيارة المثالية',
    search: 'ابحث عن سيارة...',
    all: 'الكل',
    compact: 'صغيرة',
    sedan: 'سيدان',
    suv: 'دفع رباعي',
    luxury: 'فاخرة',
    perDay: 'درهم/اليوم',
    seats: 'مقاعد',
    transmission: 'ناقل الحركة',
    fuel: 'الوقود',
    manual: 'يدوي',
    automatic: 'أوتوماتيك',
    diesel: 'ديزل',
    gasoline: 'بنزين',
    unavailable: 'غير متوفرة',
    back: '← رجوع',
    pricePerDay: 'السعر لليوم',
    bookNow: 'احجز الآن',
    carUnavailable: 'السيارة غير متوفرة',
    bookingTitle: 'حجز',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    startDate: 'تاريخ البداية (يوم/شهر/سنة)',
    endDate: 'تاريخ النهاية (يوم/شهر/سنة)',
    days: 'عدد الأيام',
    total: 'المجموع',
    cashPayment: '💵 الدفع نقدا عند التسليم',
    confirm: 'تأكيد الحجز',
    cancel: 'إلغاء',
    error: 'خطأ',
    fillAllFields: 'يرجى ملء جميع الحقول',
    bookingConfirmed: 'تم تأكيد الحجز!',
    contactSoon: 'سنتصل بك قريبا لتأكيد حجزك.',
    ok: 'حسنا',
    myBookings: 'حجوزاتي',
    noBookings: 'لا توجد حجوزات',
    bookCar: 'احجز سيارة',
    from: 'من',
    to: 'إلى',
    status: 'الحالة',
    pending: 'قيد الانتظار',
    home: 'الرئيسية',
    bookings: 'الحجوزات',
    contactUs: 'اتصل بنا',
    callUs: 'اتصل بنا',
    color: 'اللون',
    year: 'السنة',
    contactWhatsApp: 'تواصل عبر واتساب',
  },
  fr: {
    appTitle: 'Lamar Rent Car',
    appSubtitle: 'Trouvez votre voiture idéale',
    search: 'Rechercher une voiture...',
    all: 'Tous',
    compact: 'Compacte',
    sedan: 'Berline',
    suv: 'SUV',
    luxury: 'Luxe',
    perDay: 'DH / jour',
    seats: 'places',
    transmission: 'Transmission',
    fuel: 'Carburant',
    manual: 'Manuelle',
    automatic: 'Automatique',
    diesel: 'Diesel',
    gasoline: 'Essence',
    unavailable: 'Non disponible',
    back: '← Retour',
    pricePerDay: 'Prix par jour',
    bookNow: 'Réserver maintenant',
    carUnavailable: 'Voiture non disponible',
    bookingTitle: 'Réserver',
    fullName: 'Nom complet',
    phone: 'Numéro de téléphone',
    startDate: 'Date de début (JJ/MM/AAAA)',
    endDate: 'Date de fin (JJ/MM/AAAA)',
    days: 'Nombre de jours',
    total: 'Total',
    cashPayment: '💵 Paiement en espèces à la livraison',
    confirm: 'Confirmer la réservation',
    cancel: 'Annuler',
    error: 'Erreur',
    fillAllFields: 'Veuillez remplir tous les champs',
    bookingConfirmed: 'Réservation confirmée!',
    contactSoon: 'Nous vous contacterons bientôt pour confirmer votre réservation.',
    ok: 'OK',
    myBookings: 'Mes Réservations',
    noBookings: 'Aucune réservation',
    bookCar: 'Réserver une voiture',
    from: 'Du',
    to: 'au',
    status: 'Statut',
    pending: 'En attente',
    home: 'Accueil',
    bookings: 'Réservations',
    contactUs: 'Contactez-nous',
    callUs: 'Appelez-nous',
    color: 'Couleur',
    year: 'Année',
    contactWhatsApp: 'Contacter sur WhatsApp',
  },
};

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [cars, setCars] = useState(LAMAR_CARS);
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('Tous');
  const [bookingModalVisible, setBookingModalVisible] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    phone: '',
    startDate: '',
    endDate: '',
    days: 1,
  });
  const [myBookings, setMyBookings] = useState([]);
  const [language, setLanguage] = useState('fr'); // 'ar' ou 'fr'

  const t = translations[language];

  // Filtrer les voitures
  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.color.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'Tous' || filterType === t.all || car.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Types de voitures pour les filtres
  const carTypes = [t.all, t.compact];

  // Fonction pour appeler
  const makePhoneCall = () => {
    Linking.openURL('tel:+212644965644');
  };

  // Fonction pour ouvrir WhatsApp avec message pré-rempli
  const openWhatsApp = (car) => {
    const message = language === 'ar' 
      ? `السلام عليكم، أنا مهتم بكراء ${car.name} ${car.color} (${car.year})\nالسعر: ${car.price} درهم/اليوم`
      : `Bonjour, je suis intéressé par la location de ${car.name} ${car.color} (${car.year})\nPrix: ${car.price} DH/jour`;
    
    const phoneNumber = '212644965644'; // Sans le +
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => {
      Alert.alert('Erreur', 'Impossible d\'ouvrir WhatsApp. Veuillez vérifier que l\'application est installée.');
    });
  };

  // Écran d'accueil
  const HomeScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>🚗 {t.appTitle}</Text>
          <View style={styles.languageSwitch}>
            <TouchableOpacity
              style={[styles.langButton, language === 'fr' && styles.langButtonActive]}
              onPress={() => setLanguage('fr')}
            >
              <Text style={[styles.langText, language === 'fr' && styles.langTextActive]}>FR</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.langButton, language === 'ar' && styles.langButtonActive]}
              onPress={() => setLanguage('ar')}
            >
              <Text style={[styles.langText, language === 'ar' && styles.langTextActive]}>ع</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.headerSubtitle}>{t.appSubtitle}</Text>
        <TouchableOpacity style={styles.callButton} onPress={makePhoneCall}>
          <Text style={styles.callButtonText}>📞 {t.callUs}: +212 644 965 644</Text>
        </TouchableOpacity>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={t.search}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filtres */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {carTypes.map(type => (
          <TouchableOpacity
            key={type}
            style={[styles.filterButton, filterType === type && styles.filterButtonActive]}
            onPress={() => setFilterType(type)}
          >
            <Text style={[styles.filterText, filterType === type && styles.filterTextActive]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Liste des voitures */}
      <FlatList
        data={filteredCars}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.carCard}
            onPress={() => {
              setSelectedCar(item);
              setCurrentScreen('details');
            }}
          >
            <Image source={item.image} style={styles.carImage} />
            <View style={styles.carInfo}>
              <View style={styles.carHeader}>
                <View>
                  <Text style={styles.carName}>{item.name} {item.color}</Text>
                  <Text style={styles.carYear}>{t.year}: {item.year}</Text>
                </View>
                {!item.available && (
                  <View style={styles.unavailableBadge}>
                    <Text style={styles.unavailableText}>{t.unavailable}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.carType}>{item.type}</Text>
              <View style={styles.carDetails}>
                <Text style={styles.carDetailText}>👥 {item.seats} {t.seats}</Text>
                <Text style={styles.carDetailText}>⚙️ {t.manual}</Text>
                <Text style={styles.carDetailText}>⛽ {t.diesel}</Text>
              </View>
              <Text style={styles.carPrice}>{item.price} {t.perDay}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.carList}
      />
    </View>
  );

  // Écran de détails
  const DetailsScreen = () => {
    if (!selectedCar) return null;

    return (
      <ScrollView style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.backButtonText}>{t.back}</Text>
        </TouchableOpacity>

        <Image source={selectedCar.image} style={styles.detailImage} />

        <View style={styles.detailContent}>
          <Text style={styles.detailName}>{selectedCar.name} {selectedCar.color}</Text>
          <Text style={styles.detailType}>{selectedCar.type} • {t.year}: {selectedCar.year}</Text>

          <View style={styles.detailSpecs}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>{t.seats}</Text>
              <Text style={styles.specValue}>👥 {selectedCar.seats}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>{t.transmission}</Text>
              <Text style={styles.specValue}>⚙️ {t.manual}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>{t.fuel}</Text>
              <Text style={styles.specValue}>⛽ {t.diesel}</Text>
            </View>
          </View>

          <View style={styles.priceSection}>
            <Text style={styles.priceLabel}>{t.pricePerDay}</Text>
            <Text style={styles.priceValue}>{selectedCar.price} DH</Text>
          </View>

          {selectedCar.available ? (
            <TouchableOpacity
              style={styles.whatsappButton}
              onPress={() => openWhatsApp(selectedCar)}
            >
              <Text style={styles.whatsappButtonText}>💬 {t.contactWhatsApp}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.unavailableButton}>
              <Text style={styles.unavailableButtonText}>{t.carUnavailable}</Text>
            </View>
          )}

          <TouchableOpacity style={styles.callButtonDetail} onPress={makePhoneCall}>
            <Text style={styles.callButtonDetailText}>📞 {t.callUs}: +212 644 965 644</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  // Modal de réservation
  const BookingModal = () => (
    <Modal
      visible={bookingModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setBookingModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{t.bookingTitle} {selectedCar?.name} {selectedCar?.color}</Text>

          <TextInput
            style={styles.input}
            placeholder={t.fullName}
            value={bookingData.name}
            onChangeText={text => setBookingData({ ...bookingData, name: text })}
          />

          <TextInput
            style={styles.input}
            placeholder={t.phone}
            value={bookingData.phone}
            onChangeText={text => setBookingData({ ...bookingData, phone: text })}
            keyboardType="phone-pad"
          />

          <TextInput
            style={styles.input}
            placeholder={t.startDate}
            value={bookingData.startDate}
            onChangeText={text => setBookingData({ ...bookingData, startDate: text })}
          />

          <TextInput
            style={styles.input}
            placeholder={t.endDate}
            value={bookingData.endDate}
            onChangeText={text => setBookingData({ ...bookingData, endDate: text })}
          />

          <TextInput
            style={styles.input}
            placeholder={t.days}
            value={bookingData.days.toString()}
            onChangeText={text => setBookingData({ ...bookingData, days: parseInt(text) || 1 })}
            keyboardType="numeric"
          />

          <View style={styles.totalSection}>
            <Text style={styles.totalLabel}>{t.total}:</Text>
            <Text style={styles.totalValue}>
              {(selectedCar?.price || 0) * bookingData.days} DH
            </Text>
          </View>

          <Text style={styles.paymentNote}>{t.cashPayment}</Text>

          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => {
              if (!bookingData.name || !bookingData.phone || !bookingData.startDate || !bookingData.endDate) {
                Alert.alert(t.error, t.fillAllFields);
                return;
              }

              const newBooking = {
                id: Date.now().toString(),
                car: selectedCar,
                ...bookingData,
                total: (selectedCar?.price || 0) * bookingData.days,
                status: t.pending,
                date: new Date().toLocaleDateString(),
              };

              setMyBookings([...myBookings, newBooking]);
              setBookingModalVisible(false);
              setBookingData({ name: '', phone: '', startDate: '', endDate: '', days: 1 });
              Alert.alert(
                t.bookingConfirmed,
                t.contactSoon,
                [
                  {
                    text: t.ok,
                    onPress: () => setCurrentScreen('bookings'),
                  },
                ]
              );
            }}
          >
            <Text style={styles.confirmButtonText}>{t.confirm}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => {
              setBookingModalVisible(false);
              setBookingData({ name: '', phone: '', startDate: '', endDate: '', days: 1 });
            }}
          >
            <Text style={styles.cancelButtonText}>{t.cancel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Écran des réservations
  const BookingsScreen = () => (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.backButtonText}>{t.back}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.myBookings}</Text>
      </View>

      {myBookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>{t.noBookings}</Text>
          <TouchableOpacity
            style={styles.emptyStateButton}
            onPress={() => setCurrentScreen('home')}
          >
            <Text style={styles.emptyStateButtonText}>{t.bookCar}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={myBookings}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.bookingCard}>
              <Image source={item.car.image} style={styles.bookingImage} />
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingCarName}>{item.car.name} {item.car.color}</Text>
                <Text style={styles.bookingDate}>
                  {t.from} {item.startDate} {t.to} {item.endDate}
                </Text>
                <Text style={styles.bookingDays}>{item.days} {language === 'ar' ? 'أيام' : 'jour(s)'}</Text>
                <Text style={styles.bookingTotal}>{t.total}: {item.total} DH</Text>
                <View style={styles.bookingStatus}>
                  <Text style={styles.bookingStatusText}>{item.status}</Text>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.bookingsList}
        />
      )}
    </View>
  );

  // Navigation en bas
  const BottomNav = () => (
    <View style={styles.bottomNav}>
      <TouchableOpacity
        style={styles.navButton}
        onPress={() => setCurrentScreen('home')}
      >
        <Text style={[styles.navIcon, currentScreen === 'home' && styles.navIconActive]}>🏠</Text>
        <Text style={[styles.navText, currentScreen === 'home' && styles.navTextActive]}>{t.home}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navButton}
        onPress={() => setCurrentScreen('bookings')}
      >
        <Text style={[styles.navIcon, currentScreen === 'bookings' && styles.navIconActive]}>📋</Text>
        <Text style={[styles.navText, currentScreen === 'bookings' && styles.navTextActive]}>
          {t.bookings}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navButton}
        onPress={makePhoneCall}
      >
        <Text style={styles.navIcon}>📞</Text>
        <Text style={styles.navText}>{t.contactUs}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'details' && <DetailsScreen />}
      {currentScreen === 'bookings' && <BookingsScreen />}
      {currentScreen !== 'details' && <BottomNav />}
      <BookingModal />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 20,
    paddingTop: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    opacity: 0.9,
  },
  languageSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    padding: 2,
  },
  langButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  langButtonActive: {
    backgroundColor: '#fff',
  },
  langText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  langTextActive: {
    color: '#2563eb',
  },
  callButton: {
    backgroundColor: '#10b981',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  callButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  callButtonDetail: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  callButtonDetailText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    padding: 15,
    backgroundColor: '#fff',
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },
  filterContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  carList: {
    padding: 15,
  },
  carCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  carImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  carInfo: {
    padding: 15,
  },
  carHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  carYear: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  carType: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  carDetails: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 15,
  },
  carDetailText: {
    fontSize: 12,
    color: '#666',
  },
  carPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 10,
  },
  unavailableBadge: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  unavailableText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  detailImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  detailContent: {
    padding: 20,
  },
  detailName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  detailType: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  detailSpecs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  specItem: {
    alignItems: 'center',
  },
  specLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  specValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  priceSection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 16,
    color: '#fff',
  },
  priceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  bookButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  whatsappButton: {
    backgroundColor: '#25D366',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  whatsappButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  unavailableButton: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  unavailableButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 15,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  paymentNote: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  confirmButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  emptyStateButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
  },
  emptyStateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookingsList: {
    padding: 15,
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bookingImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  bookingInfo: {
    padding: 15,
  },
  bookingCarName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  bookingDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  bookingDays: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
  bookingTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 10,
  },
  bookingStatus: {
    backgroundColor: '#fbbf24',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  bookingStatusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingVertical: 10,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  navIconActive: {
    opacity: 1,
  },
  navText: {
    fontSize: 12,
    color: '#666',
  },
  navTextActive: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
});

export default App;
