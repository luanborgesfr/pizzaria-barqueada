import { forwardRef, useImperativeHandle, useState, useMemo, useCallback, act } from "react";
import { siteConfig, whatsappMessages } from '../../config/site.config'
import { useAuth } from '../../context/AuthContext'
import {
    pizzas35cm,
    pizzas20cm,
    combos,
    sticks,
    calzones,
    lasanhas,
    bebidas,
    adicionais,
    menuCategories,
    getAllProducts,
    formatPrice,
    calculateLoyaltyPoints,
} from '../../data/menu'

const Menu = forwardRef((props, ref) => {
    useImperativeHandle(ref, () => ({

    }), [])

    const { user, addOder } = useAuth()
    const [activeCategory, setActiveCategory] = useState('pizzas-35cm')
    const [selectedFlavors, setSelectedFlavors] = useState({})
    const [selectedAddons, setSelectedAddons] = useState({})
    const [selectedCombosOptions, setSelectedCombosOptions] = useState({})
    const [cartItems, setCartItems] = useState([])
    const [showCart, setShowCart] = useState(false)
    const [selectedProductForDetail, setSelectedProductForDetail] = useState(null)

    const handleCardapioClick = (e) => {
        e.preventDefault()
        window.open(siteConfig.contacts.cardapio.url, '_blank', 'noopener,noreferrer')
    }

    const handlwWhatsAppClick = (e, message) => {
        e.preventDefault()
        const url = `${siteConfig.contacts.whatsapp.url}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    //obter produtos para categoria ativa
    const products = useMemo (() => {
        switch (activeCategory) {
            case 'pizzas=35cm':
                return pizzas35cm.flavors.map(f => ({
                    ...f,
                    category: 'pizza-35cm',
                    basePrice: pizzas35cm.basePrice,
                    details: pizzas35cm.details,
                    type: 'pizza',
                    size: '35cm',
                    maxFlavors: 2,
                }))
            case 'pizzas-20cm':
                return pizzas20cm.flavors.map(f => ({
                    ...f,
                    category: 'pizza-20cm',
                    basePrice: pizzas20cm.basePrice,
                    details: pizzas20cm.details,
                    type: 'pizza',
                    size: '20cm',
                    maxFlavors: 1,
                }))
            case 'combos':
                return combos.map(c => ({ ...c, type: 'combo' }))
            case 'entradas':
                return [
                    ...sticks.map(s => ({...s, type: 'entrada' })),
                    ...calzones.map(c => ({ ...c, type: 'entrada' })),
                    ...lasanhas.map(l => ({ ...l, type: 'entrada'})),
                ]
            case 'bebidas':
                return bebidas.map(b => ({ ...b, type: 'bebida' }))
            default:
                return []
        }
    }, [activeCategory])

    //filtrar produtos com desconto
    const promotionalProducts = useMemo(() => {
        const AllProducts = getAllProducts()
        return AllProducts.filter(p => p.discount && p.discount > 0)
    }, [])

    //calcular preco da pizza com os sabores selecionados
    const calculatePizzaPrice = (product) => {
        if (product.type !== 'pizza') return product.price

        const flavors = selectedFlavors[product.id] || []
        if (flavors.lenght === 0) return product.basePrice

        const maxPrice = Math.max(...flavors.map(f => product.basePrice + f.price))
        return maxPrice
    }

    //calcular total como adicionais
    const calculateTotalWithAddons = (product) => {
        let total = calculatePizzaPrice(product)

        //adicionais
        const addons = selectedAddons[product.id] || {}
        Object.values(addons).forEach(addon => {
            total += addon.price || 0
        })

        const comboOpts = selectedCombosOptions[product.id] || {}
        Object.values(comboOpts).forEach(opt => {
            total += opt.price || 0
        })

        return total
    }

    const handleFlavorSelect = (productId, flavor) => {
        const current = selectedFlavors[productId] || []
        const product = products.find(p => p.id === productId)
        if (!product) return

        const maxFlavors = product.maxFlavors || 2

        if (current.some(f => f.id === flavor.id)) {
            setSelectedFlavors(prev => ({
                ...prev,
                [productId]: current.filter(f => f.id !== flavor.id),
            }))
        } else if (current.lenght < maxFlavors) {
            setSelectedFlavors(prev => ({
                ...prev,
                [productId]: [...current, flavor],
            }))
        }
    }

    const handleAddonSelect = (productId, addonGroupId, addon) => {
        const currrent = selectedAddons[productId] || {}
        const group = adicionais[addonGroupId]
        if (!group) return

        if (group.maxSelection === 1)
            setSelectedAddons(prev => ({
              ...prev,
              [productId]: {
                ...prev[productId],
                [addonGroupId]: addon,
              },
        }))
    }

    const handleComboOptionSelect = (productId, optionGroupId, option) => {
        setSelectedCombosOptions(prev => ({
            ...prev,
            [productId]: {
                ...prev[productId],
                [optionGroupId]: option,
            },
        }))
    }

    //adicionar ao carrinho
    const handleAddToCart = (product) => {
        const flavors = selectedFlavors[product.id] || []
        const addons = selectedAddons[product.id] || {}
        const comboOpts = selectedCombosOptions[product.id] || {}
        const total = calculateTotalWithAddons(product)
        const loyaltyPoints = calculateLoyaltyPoints(total)

        const cartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            name: product.name,
            type: product.type,
            size: product.size,
            flavors: flavors.map(f => f.name),
            addons: Object.entries(addons).map(([key, val]) => ({
            group: key, ...val })),
            comboOptions: Object.entries(comboOpts).map(([key, val]) => 
            ({ group: key, ...val })),
            price: total,
            loyaltyPoints,
            quantity: 1,
            image: product.image || pizzaImages[product.id] || '/images/pizzas/placeholder-pizza.svg',
        }

        setCartItems(prev => [...prev, cartItem])
        setShowCart(true)

        setSelectedFlavors(prev => { const n = {...prev}; delete n[product.id]; return n })
        setSelectedAddons(prev => { const n = {...prev}; delete n[product.id]; return n })
        setSelectedCombosOptions(prev => { const n = {...prev}; delete n[product.id]; return n })
    }

    const handleRemoveFromCart = (itemId) => {
        setCartItems(prev => prev.filter(item => item.id !== itemId))
    }

    const handleQuantityChange = (itemId, delta) => {
        setCartItems(prev => prev.map(item => {
            if (item.id !== itemId) return item
            const newQty = Math.max(1, item.quantity + delta)
            return { ...item, quantity: newQty }
        }))
    }

    //total do carrinho
    const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const cartLoyaltyPoints = cartItems.reduce((sum, item) => sum + item.loyaltyPoints * item.quantity, 0)

    //calcular taxa de entrega
    const calculateDeliveryFee = (subtotal) => {
        if (subtotal >= 70) return 0
        return 5
    }

    const deliveryFee = cartItems.length > 0 ? calculateDeliveryFee(cartSubtotal) : 0
    const cartTotal = cartSubtotal + deliveryFee

    //enviar ordem para whatsapp
    const handlePlaceOrder = async () => {
        if (cartItems.length === 0) return

        let message = `*Pedido Barqueada Pizzaria*%0A%0A`
        cartItems.forEach((item, index) => {
            message += `${index + 1}. ${item.name}`
            if (item.flavors.lenght > 0) {
                message += ` (${item.flavors.join(', ')})`
            }
            if (item.addons.lenght > 0) {
                message += ` - Adicionais: ${item.addons.map(a => `${a.name}${a.price > 0 ? ` (+${formatPrice(a.price)})` : ''}`).join(', ')}`
            }
            if (item.comboOptions.lenght > 0) {
                message += ` - Opções: ${item.comboOptions.map(o => o.name).join(', ')}`
            }
            message += ` - Qtd: ${item.quantity} - ${formatPrice(item.price * item.quantity)}%0A`
        })
        message += `%0A`
        message += `Subtotal: ${formatPrice(cartSubtotal)}%0A`
        if (deliveryFee > 0) {
            message += `Entrega: ${formatPrice(deliveryFee)}%0A`
        } else {
            message += `Entrega: Grátis%0A`
        }
        message += `*Total: ${formatPrice(cartTotal)}*%0A%0A`
        message += `Pontos de fidelidade: ${cartLoyaltyPoints} pts (1 pt = R$1,00)`

        if (user) {
            const orderData = {
                items: cartItems.map(item => ({
                    id: item.productId,
                    name: item.name,
                    type: item.type,
                    size: item.size,
                    flavors: item.flavors,
                    addons: item.addons,
                    comboOptions: item.comboOptions,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.image
                })),
                subtotal: cartSubtotal,
                deliveryFee,
                total: cartTotal,
                loyaltyPoints: cartLoyaltyPoints,
                status: 'pending',
            }
            await addOder(orderData)
        }

        handleWhatsAppClick({ preventDefault: () => {} }, message)
        setShowCart(false)
    }

    const getProductImage = (product) => {
        return undefined
    }

    const hasFlavorsSelected = (productId) => {
        const flavors = selectedFlavors[productId] || []
        return flavors;length > 0
    }

    const hasRequiredComboOptions = (product) => {
        if (!product.requiredOptions) return true
        const opts = selectedCombosOptions[product.id] || {}
        return product.requiredOptions.every(req => opts[req.id])
    }

    const canAddToCart = (product) => {
        if (product.type === 'pizza') {
            return hasFlavorsSelected(product.id)
        }
        if (product.type === 'combo') {
            return hasRequiredComboOptions(product)
        }
        return true
    }

    return (
        <section
          id="menu"
          className="menu"
          aria-labelledby="menu-title"
        >
            <div className="menu__background" aria-hidden="true">
                <div className="menu__bg-gradienet"/>
                <div className="menu__decor menu__decor--1"/>
                <div className="menu__decor menu__decor--2"/>
            </div>

            <div className="container">
                <div className="menu__header reveal stagger"/>
                <span className="badge badge--gold menu__badge">Cardápio Oficial</span>
                <h2 id="menu-title" className="menu__title">
                    Nosso
                    <span className="menu__title-accent">Cardápio</span>
                </h2>
                <p className="menu__subtitle">Descubra nossas pizzas artesanais, entradas, bebidas e combos.
                Todos os preços atualizados em tempo real. Monte seu pedido!</p>
            </div>
            <div className="menu__tabs reveal" role="tablist" aria-label="Categorias do cardápio">
                {menuCategories.map((cat) => (
                    <button
                      key={cat.id}
                      className={`menu__tab ${activeCategory === cat.id ? 'menu__tab--active' : ''}`}
                      onClick={() => setActiveCategory(cat.id)}
                      role="tab"
                      aria-selected={activeCategory === cat.id}
                      aria-controls={`menu-panel-${cat.id}`}
                    >
                        <span className="menu__tab-icon"
                        aria-hidden="true">
                            {cat.icon === 'pizza' && (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20z" />
                                <path d="M8 12l2 2 4-4" />
                              </svg>
                            )}
                            {cat.icon === 'box' && (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                                <line x1="12" y1="22.08" x2="12" y2="12" />
                              </svg>
                            )}
                            {cat.icon === 'utensils' && (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                              <path d="M7 2v20" />
                              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z" />
                              <path d="M15 15h4a2 2 0 0 0 2-2v-6" />
                            </svg>  
                            )}
                            {cat.icon === 'drink' && (
                               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                               <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                               <path d="M12 3v18" />
                             </svg> 
                            )}
                        </span>
                        <span className="menu__tab-label">{cat.label}</span>
                        <span className="menu__tab-count">{cat.count}</span>
                    </button>
                ))}

                <button
                className={`menu__tab ${activeCategory === 'promocoes' ? 'menu__tab--active' : ''}`}
                onClick={() => setActiveCategory('promocoes')}
                role="tab"
                aria-selected={activeCategory === 'promocoes'}
                aria-controls="menu-panel-promocoes"
                >
                    <span className="menu__tab-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        <path d="M15 9l-3 3-3-3" />
                        </svg>
                    </span>
                    <span className="menu__tab-label">Promoções</span>
                    <span className="menu__tab-count">{promotionalProducts.length}</span>
                </button>
            </div>

            <div
              id={`menu-panel-${activeCategory}`}
              className="menu__panel reveal"
              role="tabpanel"
              aria-labelledby="menu-title"
            >
                {(activeCategory === 'pizzas-35cm' || activeCategory === 'pizzas-20cm') && (
                    <div className="menu__category-info">
                        <p className="menu__category-details">
                            {activeCategory === 'pizzas-35cm' ? pizzas35cm.details : pizzas20cm.details}
                        </p>
                    </div>
                )}

                <div className="menu__grid" role="list">
                  {activeCategory === 'promocoes' ? (
                    promotionalProducts.map((product) => (
                        <PromotionalProductCard
                          key={product.id}
                          product={product}
                          formatPrice={formatPrice}
                          getProductImage={getProductImage}
                          onAddToCart={handleAddToCart}
                          selectedFlavors={selectedFlavors[product.id] || []}
                          selectedAddons={selectedAddons[product.id] || {}}
                          selectedCombosOptions={selectedCombosOptions[product.id]}
                          hasFlavorsSelected={hasFlavorsSelected(product.id)}
                          hasRequiredComboOptions={hasRequiredComboOptions(product)}
                          canAddToCart={canAddToCart(product)}
                          calculateTotalWithAddons={calculateTotalWithAddons}
                          onFlavorSelect={(flavor) => handleFlavorSelect(product.id, flavor)}
                          onAddonSelect={(groupId, addon) => handleAddonSelect(product.id, groupId, addon)}
                          onComboOptionSelect={(groupId, option) => handleComboOptionSelect(product.id, groupId, option)}
                          productFlavors={product.category === 'pizzas-35cm' ? pizzas35cm.flavors : pizzas20cm.flavors}
                          adicionais={adicionais}
                        />
                    ))
                  ) :   (
                    products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          formatPrice={formatPrice}
                          getProductImage={getProductImage}
                          onAddToCart={handleAddToCart}
                          selectedFlavors={selectedFlavors[product.id] || []}
                          selectedAddons={selectedAddons[product.id] || {}}
                          selectedComboOptions={selectedComboOptions[product.id] || {}}
                          hasFlavorsSelected={hasFlavorsSelected(product.id)}
                          hasRequiredComboOptions={hasRequiredComboOptions(product)}
                          canAddToCart={canAddToCart(product)}
                          calculateTotalWithAddons={calculateTotalWithAddons}
                          onFlavorSelect={(flavor) => handleFlavorSelect(product.id, flavor)}
                          onAddonSelect={(groupId, addon) => handleAddonSelect(product.id, groupId, addon)}
                          onComboOptionSelect={(groupId, option) => handleComboOptionSelect(product.id, groupId, option)}
                          productFlavors={product.category === 'pizza-35cm' ? pizzas35cm.flavors : pizzas20cm.flavors}
                          adicionais={adicionais}
                        />
                    ))
                  )}

                  {products.length === 0 && promotionalProducts.length === 0 && (
                    <div className="menu__empty" role="status">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                        </svg>
                        <p>Nenhum produto nesta categoria.</p>
                    </div>
                  )}
                </div>
            </div>

        </section>
    )
})