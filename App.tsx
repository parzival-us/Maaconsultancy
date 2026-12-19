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
import {
  ShoppingBag,
  Heart,
  House,
  Grid2X2,
  UserRound,
  ArrowLeft,
  ArrowRight,
  Search,
  Headphones,
  Shirt,
  Sparkles,
  MapPin,
  type LucideIcon,
} from 'lucide-react-native';

const categories: { name: string; Icon: LucideIcon }[] = [
  { name: 'All', Icon: Grid2X2 },
  { name: 'Electronics', Icon: Headphones },
  { name: 'Fashion', Icon: Shirt },
  { name: 'Beauty', Icon: Sparkles },
  { name: 'Home', Icon: House },
];

const navTabs: { name: string; Icon: LucideIcon }[] = [
  { name: 'Home', Icon: House },
  { name: 'Categories', Icon: Grid2X2 },
  { name: 'Wishlist', Icon: Heart },
  { name: 'Account', Icon: UserRound },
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
  const [selectedProduct, setSelectedProduct] =
    useState<(typeof products)[number] | null>(null);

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

  if (selectedProduct) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="#B3233B" barStyle="light-content" />

        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setSelectedProduct(null)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <ArrowLeft size={19} color="#FFFFFF" />
              <Text style={styles.backButton}>Back</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.detailHeaderTitle}>Product Details</Text>
          <Heart size={22} color="#FFFFFF" />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Image
            source={{ uri: selectedProduct.image }}
            style={styles.detailImage}
            resizeMode="cover"
          />

          <View style={styles.detailContent}>
            <Text style={styles.detailCategory}>
              {selectedProduct.category}
            </Text>

            <Text style={styles.detailName}>
              {selectedProduct.name}
            </Text>

            <Text style={styles.detailRating}>
              ★ {selectedProduct.rating} · Customer rating
            </Text>

            <View style={styles.detailPriceRow}>
              <Text style={styles.detailPrice}>
                ₹{selectedProduct.price.toLocaleString('en-IN')}
              </Text>
              <Text style={styles.detailOldPrice}>
                ₹{selectedProduct.oldPrice.toLocaleString('en-IN')}
              </Text>
            </View>

            <Text style={styles.detailDescriptionTitle}>
              Product information
            </Text>

            <Text style={styles.detailDescription}>
              Discover this product at Maa Consultancy.
              Product specifications and availability will be
              updated from our store catalogue.
            </Text>

            <View style={styles.stockLabel}>
              <Text style={styles.stockText}>
                ● Product listing preview
              </Text>
            </View>

            <TouchableOpacity
              style={styles.detailAddButton}
              onPress={() => {
                setCartCount(count => count + 1);
                setSelectedProduct(null);
              }}
            >
              <Text style={styles.detailAddButtonText}>
                ADD TO BAG +
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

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
            <ShoppingBag size={25} color="#FFFFFF" strokeWidth={1.8} />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* DELIVERY */}
        <View style={styles.deliveryBar}>
          <View style={styles.deliveryLeft}>
            <MapPin size={14} color="#B3233B" strokeWidth={2} />
            <Text style={styles.deliveryText}>
              Delivering to your location
            </Text>
          </View>
          <Text style={styles.changeText}>CHANGE</Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Search size={22} color="#777777" strokeWidth={1.8} />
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
              <Text style={styles.heroButtonText}>EXPLORE NOW</Text>
              <ArrowRight size={13} color="#B3233B" strokeWidth={2.4} />
            </TouchableOpacity>
          </View>
          <Sparkles
            size={130}
            color="#C74B60"
            strokeWidth={1.2}
            style={styles.heroDecoration}
          />
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Shop by category</Text>
            <View style={styles.seeAllRow}>
              <Text style={styles.seeAll}>VIEW ALL</Text>
              <ArrowRight size={11} color="#B3233B" strokeWidth={2.4} />
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => {
              const active = selectedCategory === category.name;
              const CategoryIcon = category.Icon;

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
                    <CategoryIcon
                      size={23}
                      color={active ? '#FFFFFF' : '#B3233B'}
                      strokeWidth={1.8}
                    />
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
            <View style={styles.seeAllRow}>
              <Text style={styles.seeAll}>VIEW ALL</Text>
              <ArrowRight size={11} color="#B3233B" strokeWidth={2.4} />
            </View>
          </View>

          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                activeOpacity={0.85}
                onPress={() => setSelectedProduct(product)}
              >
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
                    <Heart size={19} color="#B3233B" strokeWidth={1.8} />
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
              </TouchableOpacity>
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
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.name;
          const TabIcon = tab.Icon;

          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.navItem}
              onPress={() => setActiveTab(tab.name)}
            >
              <TabIcon
                size={21}
                color={isActive ? '#B3233B' : '#999999'}
                strokeWidth={1.8}
              />
              <Text
                style={[
                  styles.navLabel,
                  isActive && styles.navActive,
                ]}
              >
                {tab.name}
              </Text>
            </TouchableOpacity>
          );
        })}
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
    alignItems: 'center',
    backgroundColor: '#F7F5F5',
    paddingHorizontal: 20,
    paddingVertical: 11,
  },
  deliveryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
    gap: 8,
  },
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
    bottom: -20,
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
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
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
  navLabel: { fontSize: 9, color: '#999', marginTop: 3 },
  navActive: { color: '#B3233B', fontWeight: '800' },

  detailHeader: {
    height: 58,
    backgroundColor: '#B3233B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  backButton: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  detailHeaderTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  detailImage: { width: '100%', height: 340, backgroundColor: '#F4F4F4' },
  detailContent: { padding: 22 },
  detailCategory: {
    color: '#B3233B',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  detailName: {
    color: '#222222',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 9,
  },
  detailRating: { color: '#35834D', fontSize: 13, marginTop: 12 },
  detailPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  detailPrice: { color: '#222222', fontSize: 25, fontWeight: '800' },
  detailOldPrice: {
    color: '#999999',
    fontSize: 15,
    textDecorationLine: 'line-through',
    marginLeft: 12,
  },
  detailDescriptionTitle: {
    color: '#222222',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 28,
  },
  detailDescription: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  stockLabel: {
    backgroundColor: '#F5F5F5',
    padding: 13,
    borderRadius: 8,
    marginTop: 20,
  },
  stockText: { color: '#555555', fontSize: 12 },
  detailAddButton: {
    backgroundColor: '#B3233B',
    padding: 17,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 25,
  },
  detailAddButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
});
