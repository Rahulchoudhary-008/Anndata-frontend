import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image, StyleSheet,
  StatusBar, Dimensions, FlatList, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getProducts } from './Utils/product';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from './Utils/imageUrl';
import { getCategoryImg } from './Utils/dairyImages';

const { width } = Dimensions.get('window');
const CARD_W = (width - 48) / 2;

const DAIRY_IMGS = {
  milk:   require('../assets/dairy/milk.png'),
  curd:   require('../assets/dairy/curd.png'),
  paneer: require('../assets/dairy/paneer.png'),
  ghee:   require('../assets/dairy/ghee.png'),
  butter: require('../assets/dairy/butter.jpg'),
  cheese: require('../assets/dairy/cheese.jpg'),
  cream:  require('../assets/dairy/cream.jpg'),
};

const CATEGORIES = [
  { name: 'Milk',   img: DAIRY_IMGS.milk,   color: ['#1565C0', '#1976D2'] },
  { name: 'Curd',   img: DAIRY_IMGS.curd,   color: ['#BF360C', '#D84315'] },
  { name: 'Paneer', img: DAIRY_IMGS.paneer, color: ['#E65100', '#F57C00'] },
  { name: 'Ghee',   img: DAIRY_IMGS.ghee,   color: ['#F57F17', '#F9A825'] },
  { name: 'Butter', img: DAIRY_IMGS.butter, color: ['#6A1B9A', '#8E24AA'] },
  { name: 'Cheese', img: DAIRY_IMGS.cheese, color: ['#006064', '#00838F'] },
  { name: 'Cream',  img: DAIRY_IMGS.cream,  color: ['#880E4F', '#AD1457'] },
];

const BANNERS = [
  {
    id: '1', img: require('../assets/dairy/banner1.jpg'),
    tag: 'Farm Fresh',
    title: 'Pure Milk\nEvery Morning',
    sub: 'Delivered fresh from local farms daily',
    cta: 'Order Now',
    colors: ['#1B5E2099', '#2E7D3299'],
  },
  {
    id: '2', img: require('../assets/dairy/banner2.jpg'),
    tag: 'Best Seller',
    title: 'Desi Ghee &\nFresh Paneer',
    sub: 'Traditional recipes, pure ingredients',
    cta: 'Shop Now',
    colors: ['#BF360C99', '#D8431599'],
  },
  {
    id: '3', img: require('../assets/dairy/banner3.jpg'),
    tag: 'New Arrivals',
    title: 'Complete Dairy\nCollection',
    sub: 'Milk, curd, butter, cheese & more',
    cta: 'Explore',
    colors: ['#4527A099', '#512DA899'],
  },
];

const TESTIMONIALS = [
  { name: 'Priya S.',  star: 5, text: 'Quality is amazing! Fresh milk every morning, just like from the farm.' },
  { name: 'Ravi K.',   star: 5, text: 'Best paneer I\'ve ever had. Soft, fresh, no preservatives.' },
  { name: 'Meena T.',  star: 4, text: 'Delivery is always on time. The ghee is pure gold!' },
  { name: 'Arjun M.',  star: 5, text: 'App is super easy to use. Love the same-day delivery!' },
];

const WHY_US = [
  { icon: 'eco',            label: 'No Preservatives',  sub: '100% natural',       color: '#4CAF50' },
  { icon: 'local-shipping', label: 'Same Day Delivery', sub: 'Order by 6 PM',      color: '#2196F3' },
  { icon: 'verified',       label: 'Quality Assured',   sub: 'Farm certified',     color: '#FF9800' },
  { icon: 'currency-rupee', label: 'Best Prices',       sub: 'Fair & transparent', color: '#E91E63' },
];

const ProductCard = ({ item, cart, addToCart, decreaseQty, navigation }) => {
  const qty = cart?.items?.find(i => i.product._id === item._id)?.qty || 0;
  const [imgErr, setImgErr] = useState(false);
  const discount = item.mrp && item.mrp > item.price
    ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;
  const imgUri = item.image ? getImageUrl(item.image) : null;
  const fallbackImg = getCategoryImg(item.category);

  return (
    <View style={styles.pCard}>
      {discount > 0 && (
        <View style={styles.pBadge}><Text style={styles.pBadgeTxt}>{discount}% OFF</Text></View>
      )}
      {imgUri && !imgErr ? (
        <Image source={{ uri: imgUri }} style={styles.pImg} resizeMode="cover" onError={() => setImgErr(true)} />
      ) : (
        <Image source={fallbackImg} style={styles.pImg} resizeMode="cover" />
      )}
      <View style={styles.pBody}>
        <Text style={styles.pCat}>{item.category}</Text>
        <Text style={styles.pName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.pUnit}>{item.unit}</Text>
        <View style={styles.pFooter}>
          <View>
            <Text style={styles.pPrice}>₹{item.price}</Text>
            {item.mrp > item.price && <Text style={styles.pMrp}>₹{item.mrp}</Text>}
          </View>
          {qty === 0 ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(item._id).catch(() => navigation.navigate('Login'))}
            >
              <Icon name="add" size={14} color="#4CAF50" />
              <Text style={styles.addBtnTxt}>ADD</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item._id)}>
                <Text style={styles.qtyBtnTxt}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{qty}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item._id).catch(() => {})}>
                <Text style={styles.qtyBtnTxt}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default function Home({ navigation }) {
  const { totalItems, addToCart, decreaseQty, cart } = useCart();
  const { user } = useAuth();
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [bannerIdx, setBannerIdx] = useState(0);
  const bannerRef = useRef(null);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning ☀️';
    if (h < 17) return 'Good Afternoon 🌤';
    return 'Good Evening 🌙';
  };

  useEffect(() => {
    getProducts({ limit: 20 })
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setBannerIdx(p => {
        const n = (p + 1) % BANNERS.length;
        bannerRef.current?.scrollToIndex({ index: n, animated: true });
        return n;
      });
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const cartQty = id => cart?.items?.find(i => i.product._id === id)?.qty || 0;

  return (
    <View style={{ flex: 1, backgroundColor: '#f4f5f7' }}>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* HEADER */}
      <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.hRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={require('../assets/logo.png')} style={styles.hLogo} resizeMode="contain" />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.hBrand}>Anndata</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 1 }}>
                  <Icon name="location-on" size={12} color="#a5d6a7" />
                  <Text style={styles.hLoc}> Delivering to your home</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.hCart} onPress={() => navigation.navigate('Cart')}>
              <Icon name="shopping-cart" size={24} color="#fff" />
              {totalItems > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeTxt}>{totalItems}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          <Text style={styles.hGreet}>
            {greeting()}, <Text style={{ fontWeight: '800', color: '#fff' }}>{user?.name?.split(' ')[0] || 'there'}</Text>
          </Text>
          <TouchableOpacity style={styles.searchBar} onPress={() => navigation.navigate('Search')}>
            <Icon name="search" size={18} color="#999" />
            <Text style={styles.searchTxt}>Search milk, curd, paneer, ghee…</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {/* TRUST STRIP */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={{ backgroundColor: '#fff', maxHeight: 42 }}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center' }}>
          {[
            { icon: 'eco',            txt: 'No Preservatives' },
            { icon: 'verified',       txt: 'Farm Certified' },
            { icon: 'local-shipping', txt: 'Free Delivery ₹500+' },
            { icon: 'replay',         txt: 'Easy Returns' },
            { icon: 'star',           txt: '4.8★ Rated' },
          ].map((t, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
              <Icon name={t.icon} size={14} color="#4CAF50" />
              <Text style={{ fontSize: 11, fontWeight: '600', color: '#444', marginLeft: 4 }}>{t.txt}</Text>
            </View>
          ))}
        </ScrollView>

        {/* HERO BANNERS */}
        <View style={{ marginTop: 8 }}>
          <FlatList
            ref={bannerRef}
            data={BANNERS}
            horizontal pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={b => b.id}
            onMomentumScrollEnd={e => setBannerIdx(Math.round(e.nativeEvent.contentOffset.x / width))}
            renderItem={({ item: b }) => (
              <View style={{ width, height: 190, overflow: 'hidden' }}>
                <Image source={b.img} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" />
                <LinearGradient colors={b.colors} style={{ flex: 1, padding: 24, justifyContent: 'flex-end' }}>
                  <View style={{ backgroundColor: 'rgba(255,255,255,0.25)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, marginBottom: 8 }}>
                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{b.tag}</Text>
                  </View>
                  <Text style={{ fontSize: 24, fontWeight: '900', color: '#fff', lineHeight: 30, marginBottom: 5 }}>{b.title}</Text>
                  <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', marginBottom: 14 }}>{b.sub}</Text>
                  <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start' }}
                    onPress={() => navigation.navigate('Search')}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '800', color: '#1B5E20', marginRight: 4 }}>{b.cta}</Text>
                    <Icon name="arrow-forward" size={14} color="#1B5E20" />
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            )}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, marginBottom: 4 }}>
            {BANNERS.map((_, i) => (
              <View key={i} style={{ width: i === bannerIdx ? 20 : 6, height: 6, borderRadius: 3, backgroundColor: i === bannerIdx ? '#4CAF50' : '#ccc', marginHorizontal: 3 }} />
            ))}
          </View>
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sRow}>
            <Text style={styles.sTitle}>Shop by Category</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.name}
                style={styles.catCard}
                onPress={() => navigation.navigate('Search', { category: cat.name })}
              >
                <Image source={cat.img} style={{ width: '100%', height: 68 }} resizeMode="cover" />
                <LinearGradient colors={cat.color} style={styles.catLabel}>
                  <Text style={styles.catName}>{cat.name}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* FEATURED PRODUCTS */}
        <View style={styles.section}>
          <View style={styles.sRow}>
            <Text style={styles.sTitle}>⭐ Featured Products</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAll}>View All →</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator color="#4CAF50" style={{ padding: 20 }} />
          ) : products.length === 0 ? (
            <View style={{ padding: 24, alignItems: 'center' }}>
              <Text style={{ fontSize: 40 }}>🥛</Text>
              <Text style={{ color: '#999', marginTop: 8, fontSize: 13 }}>No products yet</Text>
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
              {products.slice(0, 8).map(item => (
                <TouchableOpacity key={item._id} style={{ width: CARD_W, marginRight: 12 }} activeOpacity={0.92}
                  onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                  <ProductCard item={item} cart={cart} addToCart={addToCart} decreaseQty={decreaseQty} navigation={navigation} />
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* PROMO BANNER */}
        <LinearGradient colors={['#E65100', '#BF360C']} style={styles.promo}>
          <Text style={{ fontSize: 70, position: 'absolute', right: 16, opacity: 0.12 }}>🎉</Text>
          <Text style={styles.promoTag}>🎉 LIMITED OFFER</Text>
          <Text style={styles.promoTitle}>Get ₹50 Off</Text>
          <Text style={styles.promoSub}>On orders above ₹300 • Use code SAVE50</Text>
          <TouchableOpacity style={styles.promoCta} onPress={() => navigation.navigate('Search')}>
            <Text style={styles.promoCtaTxt}>Grab Deal →</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* DAILY ESSENTIALS - 2 column grid */}
        {products.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sRow}>
              <Text style={styles.sTitle}>🥛 Daily Essentials</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Search')}>
                <Text style={styles.seeAll}>View All →</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.grid}>
              {products.slice(0, 6).map(item => (
                <TouchableOpacity key={item._id} activeOpacity={0.92}
                  onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                  <ProductCard item={item} cart={cart} addToCart={addToCart} decreaseQty={decreaseQty} navigation={navigation} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* WHY ANNDATA */}
        <View style={styles.section}>
          <Text style={[styles.sTitle, { marginBottom: 14 }]}>Why Choose Anndata?</Text>
          <View style={styles.whyGrid}>
            {WHY_US.map((w, i) => (
              <View key={i} style={styles.whyCard}>
                <View style={[styles.whyCircle, { backgroundColor: w.color + '18' }]}>
                  <Icon name={w.icon} size={26} color={w.color} />
                </View>
                <Text style={styles.whyLabel}>{w.label}</Text>
                <Text style={styles.whySub}>{w.sub}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* TESTIMONIALS */}
        <View style={[styles.section, { backgroundColor: '#E8F5E9' }]}>
          <Text style={[styles.sTitle, { marginBottom: 14 }]}>💬 Customer Reviews</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
            {TESTIMONIALS.map((t, i) => (
              <View key={i} style={styles.tCard}>
                <View style={{ flexDirection: 'row', marginBottom: 8 }}>
                  {Array(t.star).fill(0).map((_, s) => (
                    <Icon key={s} name="star" size={14} color="#FFC107" />
                  ))}
                </View>
                <Text style={styles.tText}>"{t.text}"</Text>
                <Text style={styles.tName}>— {t.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* SUBSCRIBE CARD */}
        <View style={{ margin: 16 }}>
          <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.subCard}>
            <Text style={{ fontSize: 70, position: 'absolute', right: 16, top: 10, opacity: 0.12 }}>🥛</Text>
            <Text style={styles.subTag}>📅 COMING SOON</Text>
            <Text style={styles.subTitle}>Subscribe & Save</Text>
            <Text style={styles.subSub}>Daily fresh dairy delivered automatically.{'\n'}Never run out again!</Text>
            <TouchableOpacity style={styles.subBtn}>
              <Text style={styles.subBtnTxt}>Notify Me</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* STATS */}
        <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.stats}>
          {[
            { num: '10K+', lbl: 'Customers' },
            { num: '11',   lbl: 'Products' },
            { num: '4.8★', lbl: 'Rating' },
            { num: 'Same', lbl: 'Day Delivery' },
          ].map((s, i) => (
            <React.Fragment key={i}>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontSize: 16, fontWeight: '900', color: '#fff' }}>{s.num}</Text>
                <Text style={{ fontSize: 10, color: '#a5d6a7', marginTop: 2, textAlign: 'center' }}>{s.lbl}</Text>
              </View>
              {i < 3 && <View style={{ width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.2)' }} />}
            </React.Fragment>
          ))}
        </LinearGradient>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingBottom: 12 },
  hRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 4 },
  hLogo: { width: 48, height: 48, borderRadius: 24 },
  hBrand: { fontSize: 18, fontWeight: '900', color: '#fff' },
  hLoc: { fontSize: 11, color: '#a5d6a7' },
  hCart: { position: 'relative', padding: 6 },
  cartBadge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#ff5252', borderRadius: 8, minWidth: 16, height: 16, justifyContent: 'center', alignItems: 'center' },
  cartBadgeTxt: { color: '#fff', fontSize: 9, fontWeight: '800' },
  hGreet: { fontSize: 14, color: '#c8e6c9', paddingHorizontal: 16, marginTop: 6, marginBottom: 10 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, elevation: 3 },
  searchTxt: { flex: 1, fontSize: 13, color: '#aaa', marginLeft: 8 },

  section: { backgroundColor: '#fff', marginTop: 8, paddingVertical: 16, paddingLeft: 16 },
  sRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingRight: 16 },
  sTitle: { fontSize: 16, fontWeight: '800', color: '#1a1a2e' },
  seeAll: { fontSize: 13, color: '#4CAF50', fontWeight: '700' },

  catCard: { width: 88, height: 100, borderRadius: 14, overflow: 'hidden', marginRight: 10, elevation: 3 },
  catLabel: { paddingVertical: 6, alignItems: 'center' },
  catName: { color: '#fff', fontSize: 11, fontWeight: '800' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingRight: 16, justifyContent: 'space-between' },

  pCard: { width: CARD_W, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', elevation: 2, marginBottom: 12 },
  pBadge: { position: 'absolute', top: 8, left: 8, zIndex: 10, backgroundColor: '#ff5252', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  pBadgeTxt: { color: '#fff', fontSize: 9, fontWeight: '800' },
  pImg: { width: '100%', height: CARD_W * 0.7 },
  pBody: { padding: 9 },
  pCat: { fontSize: 9, color: '#4CAF50', fontWeight: '700', textTransform: 'uppercase', marginBottom: 2 },
  pName: { fontSize: 12, fontWeight: '700', color: '#1a1a2e', lineHeight: 17, marginBottom: 2 },
  pUnit: { fontSize: 10, color: '#aaa', marginBottom: 6 },
  pFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pPrice: { fontSize: 14, fontWeight: '800', color: '#1a1a2e' },
  pMrp: { fontSize: 10, color: '#ccc', textDecorationLine: 'line-through' },
  addBtn: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#4CAF50', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 4 },
  addBtnTxt: { fontSize: 11, fontWeight: '800', color: '#4CAF50', marginLeft: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#4CAF50', borderRadius: 7, overflow: 'hidden' },
  qtyBtn: { width: 24, height: 26, justifyContent: 'center', alignItems: 'center' },
  qtyBtnTxt: { color: '#fff', fontSize: 15, fontWeight: '800' },
  qtyNum: { color: '#fff', fontSize: 12, fontWeight: '800', paddingHorizontal: 5 },

  promo: { height: 150, marginTop: 8, paddingHorizontal: 24, justifyContent: 'center' },
  promoTag: { color: '#FFD54F', fontSize: 11, fontWeight: '800', marginBottom: 4 },
  promoTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 3 },
  promoSub: { fontSize: 12, color: 'rgba(255,255,255,0.85)', marginBottom: 12 },
  promoCta: { backgroundColor: '#fff', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start' },
  promoCtaTxt: { fontSize: 13, fontWeight: '800', color: '#E65100' },

  whyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingRight: 16 },
  whyCard: { width: (width - 52) / 2, backgroundColor: '#fafafa', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#eee', marginBottom: 10 },
  whyCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  whyLabel: { fontSize: 12, fontWeight: '700', color: '#222', textAlign: 'center', marginBottom: 2 },
  whySub: { fontSize: 11, color: '#999', textAlign: 'center' },

  tCard: { width: 220, backgroundColor: '#fff', borderRadius: 12, padding: 14, elevation: 2, marginRight: 12 },
  tText: { fontSize: 12, color: '#444', lineHeight: 18, fontStyle: 'italic', marginBottom: 8 },
  tName: { fontSize: 11, fontWeight: '700', color: '#4CAF50' },

  subCard: { borderRadius: 16, padding: 24, overflow: 'hidden' },
  subTag: { color: '#FFD54F', fontSize: 11, fontWeight: '800', marginBottom: 5 },
  subTitle: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 5 },
  subSub: { fontSize: 12, color: 'rgba(255,255,255,0.85)', lineHeight: 18, marginBottom: 14 },
  subBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.6)', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start' },
  subBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },

  stats: { flexDirection: 'row', marginTop: 8, padding: 16, alignItems: 'center' },
});
