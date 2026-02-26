import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeHeader } from './HomeHeader';

const HEADER_HEIGHT = 120;
const PARALLAX_FACTOR = 0.5;

interface ParallaxHomeHeaderProps {
  children: React.ReactNode;
  date: Date;
}

export function ParallaxHomeHeader({ children, date }: ParallaxHomeHeaderProps) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);
  const insets = useSafeAreaInsets();
  const screenWidth = Dimensions.get('window').width;

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [0, HEADER_HEIGHT],
          [0, HEADER_HEIGHT * PARALLAX_FACTOR]
        ),
      },
    ],
  }));

  const headerContentStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [0, 60],
          [0, -120]
        ),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { minWidth: screenWidth }]}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <Animated.View
          style={[
            styles.headerWrapper,
            headerAnimatedStyle,
            {
              marginLeft: -insets.left,
              marginRight: -insets.right,
            },
          ]}
        >
          <LinearGradient
            colors={['#023859', '#121E32']}
            style={styles.gradient}
          >
            <Animated.View style={headerContentStyle}>
              <HomeHeader date={date} />
            </Animated.View>
          </LinearGradient>
        </Animated.View>
        <View
          style={[
            styles.content,
            {
              marginLeft: -insets.left,
              marginRight: -insets.right,
              paddingLeft: 30 + insets.left,
              paddingRight: 30 + insets.right,
            },
          ]}
        >
          {children}
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
    width: '100%',
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
    alignItems: 'stretch',
  },
  headerWrapper: {
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  gradient: {
    alignSelf: 'stretch',
    paddingBottom: 45,
    minHeight: HEADER_HEIGHT,
    overflow: 'hidden',
  },
  content: {
    alignSelf: 'stretch',
    backgroundColor: 'white',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -35,
    paddingTop: 32,
    minHeight: 500,
    overflow: 'hidden',
  },
});
