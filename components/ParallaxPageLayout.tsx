import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PARALLAX_FACTOR = 0.5;

export interface ParallaxPageLayoutProps {
  children: React.ReactNode;
  headerContent?: React.ReactNode;
  headerHeight?: number;
  gradientPaddingBottom?: number;
  contentPaddingTop?: number;
  contentPaddingHorizontal?: number;
  contentMinHeight?: number;
}

export function ParallaxPageLayout({
  children,
  headerContent,
  headerHeight = 100,
  gradientPaddingBottom = 20,
  contentPaddingTop = 24,
  contentPaddingHorizontal = 20,
  contentMinHeight = 400,
}: ParallaxPageLayoutProps) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);
  const insets = useSafeAreaInsets();
  const screenWidth = Dimensions.get('window').width;

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [0, headerHeight],
          [0, headerHeight * PARALLAX_FACTOR]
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
            style={[
              styles.gradient,
              {
                paddingBottom: gradientPaddingBottom,
                minHeight: headerHeight,
              },
            ]}
          >
            {headerContent ? (
              <Animated.View style={headerContentStyle}>{headerContent}</Animated.View>
            ) : null}
          </LinearGradient>
        </Animated.View>
        <View
          style={[
            styles.content,
            {
              marginLeft: -insets.left,
              marginRight: -insets.right,
              paddingLeft: contentPaddingHorizontal + insets.left,
              paddingRight: contentPaddingHorizontal + insets.right,
              paddingTop: contentPaddingTop,
              minHeight: contentMinHeight,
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
    overflow: 'hidden',
  },
  content: {
    alignSelf: 'stretch',
    backgroundColor: 'white',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -35,
    overflow: 'hidden',
  },
});
