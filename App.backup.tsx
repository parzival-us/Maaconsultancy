
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

const categories = [
  { name: 'All', icon: '✦' },
  { name: 'Electronics', icon: '🎧' },
  { name: 'Fashion', icon: '👕' },
  { name: 'Beauty', icon: '✨' },
  { name: 'Home', icon: '🏠' },
];

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 1499,
    oldPrice: 2499,
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    id: 2,
    name: 'Classic Wrist Watch',
    category: 'Fashion',
    price: 999,
    oldPrice: 1599,
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    id: 3,
    name: 'Premium Sneakers',
    category: 'Fashion',
    price: 1899,
    oldPrice: 2999,
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
  {
    id: 4,
    name: 'Skincare Essentials',
    category: 'Beauty',
    price: 799,
    oldPrice: 1199,
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [activeTab, setActiveTab] = useState('Home');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === 'All' ||
        product.category === selectedCategory;

      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, search]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#B3233B" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Maa Consultancy</Text>
            <Text style={styles.tagline}>Trends You Can Trust</Text>
          </View>

          <TouchableOpacity style={styles.cartButton}>
            <Text style={styles.cartIcon}>♧</Text>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* DELIVERY */}
        <View style={styles.deliveryBar}>
          <Text style={styles.deliveryText}>
            📍  Delivering to your location
          </Text>
          <Text style={styles.changeText}>CHANGE</Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products, brands and more"
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* HERO BANNER */}
        <View style={styles.hero}>
          <View style={styles.heroContent}>
            <Text style={styles.heroLabel}>WELCOME TO MAA CONSULTANCY</Text>
            <Text style={styles.heroTitle}>
              Everything you love.{'\n'}All in one place.
            </Text>
            <Text style={styles.heroSubtitle}>
              Explore products across all your favourite categories.
            </Text>
            <TouchableOpacity
              style={styles.heroButton}
              onPress={() => setSelectedCategory('All')}
            >
              <Text style={styles.heroButtonText}>EXPLORE NOW  →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroDecoration}>✦</Text>
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Shop by category</Text>
            <Text style={styles.seeAll}>VIEW ALL →</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => {
              const active = selectedCategory === category.name;

              return (
                <TouchableOpacity
                  key={category.name}
                  style={styles.categoryItem}
                  onPress={() => setSelectedCategory(category.name)}
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      active && styles.categoryCircleActive,
                    ]}
                  >
                    <Text style={styles.categoryEmoji}>
                      {category.icon}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.categoryName,
                      active && styles.categoryNameActive,
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* PRODUCTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                {selectedCategory === 'All'
                  ? 'Trending products'
                  : selectedCategory}
              </Text>
              <Text style={styles.sectionSubtitle}>
                Discover something you'll love
              </Text>
            </View>
            <Text style={styles.seeAll}>VIEW ALL →</Text>
          </View>

          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productImageContainer}>
                  <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>DEAL</Text>
                  </View>
                  <TouchableOpacity style={styles.wishlist}>
                    <Text style={styles.wishlistText}>♡</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.productDetails}>
                  <Text style={styles.productCategory}>
                    {product.category}
                  </Text>
                  <Text style={styles.productName} numberOfLines={1}>
                    {product.name}
                  </Text>

                  <View style={styles.ratingRow}>
                    <Text style={styles.rating}>★ {product.rating}</Text>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.price}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </Text>
                    <Text style={styles.oldPrice}>
                      ₹{product.oldPrice.toLocaleString('en-IN')}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => setCartCount((count) => count + 1)}
                  >
                    <Text style={styles.addButtonText}>ADD TO BAG +</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {filteredProducts.length === 0 && (
            <Text style={styles.emptyText}>No matching products found.</Text>
          )}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>Maa Consultancy</Text>
          <Text style={styles.footerTagline}>Trends You Can Trust.</Text>
          <Text style={styles.footerCopyright}>
            Your favourite shopping destination.
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Categories', icon: '▦' },
          { name: 'Wishlist', icon: '♡' },
          { name: 'Account', icon: '♙' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.name)}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.navLabel,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    backgroundColor: '#B3233B',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { color: '#FFFFFF', fontSize: 23, fontWeight: '800' },
  tagline: { color: '#F5DCE1', fontSize: 11, marginTop: 3, letterSpacing: 1 },
  cartButton: { padding: 8 },
  cartIcon: { color: '#FFFFFF', fontSize: 25 },
  cartBadge: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: '#FFFFFF',
    width: 17,
    height: 17,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: { color: '#B3233B', fontSize: 10, fontWeight: 'bold' },

  deliveryBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F7F5F5',
    paddingHorizontal: 20,
    paddingVertical: 11,
  },
  deliveryText: { color: '#444', fontSize: 11 },
  changeText: { color: '#B3233B', fontSize: 10, fontWeight: '800' },

  searchContainer: {
    marginHorizontal: 18,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: '#F4F4F4',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: { fontSize: 24, color: '#777', marginRight: 8 },
  searchInput: { flex: 1, fontSize: 12, color: '#222' },

  hero: {
    margin: 18,
    marginTop: 15,
    minHeight: 210,
    backgroundColor: '#B3233B',
    borderRadius: 15,
    padding: 21,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  heroContent: { zIndex: 1 },
  heroLabel: {
    color: '#F5DCE1',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    lineHeight: 34,
    marginTop: 13,
  },
  heroSubtitle: {
    color: '#F8E8EB',
    fontSize: 11,
    marginTop: 8,
    maxWidth: 230,
    lineHeight: 17,
  },
  heroButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 17,
  },
  heroButtonText: {
    color: '#B3233B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroDecoration: {
    position: 'absolute',
    right: 5,
    bottom: -28,
    color: '#C74B60',
    fontSize: 145,
  },

  section: { marginTop: 16, paddingHorizontal: 18 },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 18, color: '#222', fontWeight: '800' },
  sectionSubtitle: { color: '#888', fontSize: 10, marginTop: 4 },
  seeAll: { color: '#B3233B', fontSize: 9, fontWeight: '800' },

  categoryItem: { alignItems: 'center', marginRight: 22, width: 65 },
  categoryCircle: {
    height: 57,
    width: 57,
    borderRadius: 29,
    backgroundColor: '#F6F1F2',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E5E7',
  },
  categoryCircleActive: {
    backgroundColor: '#B3233B',
    borderColor: '#B3233B',
  },
  categoryEmoji: { fontSize: 23 },
  categoryName: {
    color: '#555',
    fontSize: 10,
    marginTop: 8,
    textAlign: 'center',
  },
  categoryNameActive: { color: '#B3233B', fontWeight: '800' },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    overflow: 'hidden',
    marginBottom: 14,
  },
  productImageContainer: {
    height: 155,
    backgroundColor: '#F4F4F4',
  },
  productImage: { width: '100%', height: '100%' },
  discountBadge: {
    position: 'absolute',
    top: 9,
    left: 8,
    backgroundColor: '#B3233B',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
  },
  discountText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
  wishlist: {
    position: 'absolute',
    right: 9,
    top: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    width: 29,
    height: 29,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wishlistText: { color: '#B3233B', fontSize: 19 },
  productDetails: { padding: 10 },
  productCategory: {
    color: '#999',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  productName: {
    color: '#222',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  ratingRow: { marginTop: 7 },
  rating: { color: '#35834D', fontSize: 10, fontWeight: '700' },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 7 },
  price: { color: '#222', fontSize: 14, fontWeight: '800' },
  oldPrice: {
    color: '#999',
    fontSize: 10,
    textDecorationLine: 'line-through',
    marginLeft: 7,
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#B3233B',
    borderRadius: 6,
    paddingVertical: 9,
    marginTop: 11,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#B3233B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    padding: 30,
  },

  footer: {
    backgroundColor: '#F8F5F5',
    padding: 25,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  footerBrand: { color: '#B3233B', fontSize: 17, fontWeight: '800' },
  footerTagline: { color: '#555', fontSize: 11, marginTop: 5 },
  footerCopyright: { color: '#999', fontSize: 10, marginTop: 12 },

  bottomNav: {
    height: 62,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  navIcon: { fontSize: 20, color: '#999' },
  navLabel: { fontSize: 9, color: '#999', marginTop: 3 },
  navActive: { color: '#B3233B', fontWeight: '800' },
});
