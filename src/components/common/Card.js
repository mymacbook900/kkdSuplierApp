import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import colors from '../../constants/colors';

const Card = ({ children, style, onImageLoadStart, onImageLoadEnd, ...props }) => {
  const [isImageLoading, setIsImageLoading] = useState(false);

  const handleImageLoadStart = () => {
    setIsImageLoading(true);
    onImageLoadStart?.();
  };

  const handleImageLoadEnd = () => {
    setIsImageLoading(false);
    onImageLoadEnd?.();
  };

  return (
    <View style={[styles.card, style]} {...props}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, {
          onLoadStart: handleImageLoadStart,
          onLoadEnd: handleImageLoadEnd,
        })
      )}
      {isImageLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 18,
    padding: 0,
    marginVertical: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 7,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: `${colors.primary}08`,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
  },
});

export default Card;
