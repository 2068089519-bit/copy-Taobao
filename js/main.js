(function() {
    var currentUser = null;
    var users = {
        'admin': { password: 'admin123', isAdmin: true, nickname: '管理员' },
        'test': { password: 'test123', isAdmin: false, nickname: '测试用户' }
    };
    
    var cartItems = [
        { id: 1, name: '时尚女装连衣裙', price: 199, quantity: 1, image: 'img/guessYouLike/1.png', selected: true },
        { id: 2, name: '男士休闲衬衫', price: 159, quantity: 2, image: 'img/guessYouLike/2.png', selected: true },
        { id: 3, name: '智能运动手表', price: 599, quantity: 1, image: 'img/guessYouLike/3.png', selected: false }
    ];
    
    var favoriteItems = [
        { id: 1, name: '限量版运动鞋', price: 899, image: 'img/guessYouLike/4.png', category: '运动' },
        { id: 2, name: '轻奢手提包', price: 1299, image: 'img/guessYouLike/5.png', category: '箱包' },
        { id: 3, name: '高级护肤套装', price: 688, image: 'img/guessYouLike/6.png', category: '美妆' },
        { id: 4, name: '无线蓝牙耳机', price: 399, image: 'img/guessYouLike/7.png', category: '数码' }
    ];
    
    var products = [
        { id: 1, name: '时尚女装连衣裙 韩版修身显瘦', price: 199, image: 'img/guessYouLike/1.png', category: '女装', sales: 2580 },
        { id: 2, name: '男士休闲衬衫 纯棉透气', price: 159, image: 'img/guessYouLike/2.png', category: '男装', sales: 1890 },
        { id: 3, name: '智能运动手表 心率监测', price: 599, image: 'img/guessYouLike/3.png', category: '数码', sales: 3200 },
        { id: 4, name: '限量版运动鞋 轻便透气', price: 899, image: 'img/guessYouLike/4.png', category: '运动', sales: 4500 },
        { id: 5, name: '轻奢手提包 真皮材质', price: 1299, image: 'img/guessYouLike/5.png', category: '箱包', sales: 1200 },
        { id: 6, name: '高级护肤套装 补水保湿', price: 688, image: 'img/guessYouLike/6.png', category: '美妆', sales: 5600 },
        { id: 7, name: '无线蓝牙耳机 降噪功能', price: 399, image: 'img/guessYouLike/7.png', category: '数码', sales: 8900 },
        { id: 8, name: '复古风格眼镜 防蓝光', price: 299, image: 'img/guessYouLike/8.png', category: '配饰', sales: 3400 },
        { id: 9, name: '家用智能电饭煲 多功能', price: 459, image: 'img/guessYouLike/9.png', category: '家电', sales: 6700 },
        { id: 10, name: '便携式蓝牙音箱 高品质', price: 199, image: 'img/guessYouLike/10.png', category: '数码', sales: 4300 },
        { id: 11, name: '夏季新品T恤 纯棉舒适', price: 79, image: 'img/guessYouLike/11.png', category: '男装', sales: 12000 },
        { id: 12, name: '时尚太阳镜 防紫外线', price: 259, image: 'img/guessYouLike/12.png', category: '配饰', sales: 2800 }
    ];

    function init() {
        createLoginModal();
        createRegisterModal();
        createCartPage();
        createFavoritePage();
        createSearchResultPage();
        createNoResultModal();
        createSideNavModals();
        bindEvents();
    }
    
    function createLoginModal() {
        var modal = document.createElement('div');
        modal.id = 'login-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content login-modal">
                <span class="modal-close">&times;</span>
                <div class="modal-header">
                    <h2>欢迎登录淘宝</h2>
                    <p>登录享更多优惠</p>
                </div>
                <form class="login-form">
                    <div class="form-group">
                        <label>用户名</label>
                        <input type="text" id="login-username" placeholder="请输入用户名" autocomplete="off">
                    </div>
                    <div class="form-group">
                        <label>密码</label>
                        <input type="password" id="login-password" placeholder="请输入密码">
                    </div>
                    <div class="form-group checkbox-group">
                        <label><input type="checkbox" id="remember-me"> 记住我</label>
                        <a href="javascript:;" class="forgot-password">忘记密码？</a>
                    </div>
                    <button type="submit" class="btn-login">登 录</button>
                </form>
                <div class="modal-footer">
                    <p>还没有淘宝账号？<a href="javascript:;" class="go-register">免费注册</a></p>
                </div>
                <div class="login-tips">
                    <p>管理员账号：admin / admin123</p>
                    <p>测试账号：test / test123</p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    function createRegisterModal() {
        var modal = document.createElement('div');
        modal.id = 'register-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content register-modal">
                <span class="modal-close">&times;</span>
                <div class="modal-header">
                    <h2>免费注册</h2>
                    <p>加入淘宝，开启购物之旅</p>
                </div>
                <form class="register-form">
                    <div class="form-group">
                        <label>用户名</label>
                        <input type="text" id="register-username" placeholder="请输入用户名（4-20位字符）" autocomplete="off">
                        <span class="error-msg"></span>
                    </div>
                    <div class="form-group">
                        <label>手机号</label>
                        <input type="tel" id="register-phone" placeholder="请输入手机号" autocomplete="off">
                        <span class="error-msg"></span>
                    </div>
                    <div class="form-group">
                        <label>验证码</label>
                        <div class="verify-code-group">
                            <input type="text" id="register-code" placeholder="请输入验证码" autocomplete="off">
                            <button type="button" class="btn-code" id="send-code">获取验证码</button>
                        </div>
                        <span class="error-msg"></span>
                    </div>
                    <div class="form-group">
                        <label>密码</label>
                        <input type="password" id="register-password" placeholder="请输入密码（6-20位字符）">
                        <span class="error-msg"></span>
                    </div>
                    <div class="form-group">
                        <label>确认密码</label>
                        <input type="password" id="register-password2" placeholder="请再次输入密码">
                        <span class="error-msg"></span>
                    </div>
                    <div class="form-group checkbox-group">
                        <label><input type="checkbox" id="agree-terms" checked> 我已阅读并同意</label>
                        <a href="javascript:;" class="terms">《淘宝服务协议》</a>
                    </div>
                    <button type="submit" class="btn-register">注 册</button>
                </form>
                <div class="modal-footer">
                    <p>已有淘宝账号？<a href="javascript:;" class="go-login">立即登录</a></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    function createCartPage() {
        var page = document.createElement('div');
        page.id = 'cart-page';
        page.className = 'page-container';
        page.style.display = 'none';
        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <a href="javascript:;" class="back-home"><i class="iconfont icon-fanhui"></i> 返回首页</a>
                    <h1>我的购物车</h1>
                    <div class="user-info">
                        <span class="user-name"></span>
                    </div>
                </div>
            </div>
            <div class="page-main">
                <div class="cart-container">
                    <div class="cart-header">
                        <div class="cart-checkbox"><input type="checkbox" id="select-all" checked> 全选</div>
                        <div class="cart-info">商品信息</div>
                        <div class="cart-price">单价</div>
                        <div class="cart-quantity">数量</div>
                        <div class="cart-subtotal">小计</div>
                        <div class="cart-action">操作</div>
                    </div>
                    <div class="cart-items" id="cart-items-list"></div>
                    <div class="cart-footer">
                        <div class="cart-footer-left">
                            <label><input type="checkbox" id="select-all-footer" checked> 全选</label>
                            <a href="javascript:;" class="delete-selected">删除选中</a>
                            <a href="javascript:;" class="clear-cart">清空购物车</a>
                        </div>
                        <div class="cart-footer-right">
                            <span class="cart-summary">已选 <strong class="selected-count">0</strong> 件商品</span>
                            <span class="cart-total">合计：<strong class="total-price">¥0.00</strong></span>
                            <button class="btn-checkout">结 算</button>
                        </div>
                    </div>
                </div>
                <div class="cart-empty" id="cart-empty" style="display:none;">
                    <div class="empty-icon">
                        <i class="iconfont icon-gouwuche"></i>
                    </div>
                    <h3>购物车空空如也</h3>
                    <p>快去挑选心仪的商品吧！</p>
                    <a href="javascript:;" class="btn-go-shopping back-home">去购物</a>
                </div>
            </div>
        `;
        document.body.appendChild(page);
    }
    
    function createFavoritePage() {
        var page = document.createElement('div');
        page.id = 'favorite-page';
        page.className = 'page-container';
        page.style.display = 'none';
        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <a href="javascript:;" class="back-home"><i class="iconfont icon-fanhui"></i> 返回首页</a>
                    <h1>我的收藏夹</h1>
                    <div class="user-info">
                        <span class="user-name"></span>
                    </div>
                </div>
            </div>
            <div class="page-main">
                <div class="favorite-container">
                    <div class="favorite-tabs">
                        <button class="tab-btn active" data-category="all">全部商品</button>
                        <button class="tab-btn" data-category="运动">运动</button>
                        <button class="tab-btn" data-category="箱包">箱包</button>
                        <button class="tab-btn" data-category="美妆">美妆</button>
                        <button class="tab-btn" data-category="数码">数码</button>
                    </div>
                    <div class="favorite-items" id="favorite-items-list"></div>
                </div>
                <div class="favorite-empty" id="favorite-empty" style="display:none;">
                    <div class="empty-icon">
                        <i class="iconfont icon-shoucangjia"></i>
                    </div>
                    <h3>还没有收藏任何商品</h3>
                    <p>快去收藏心仪的商品吧！</p>
                    <a href="javascript:;" class="btn-go-shopping back-home">去逛逛</a>
                </div>
            </div>
        `;
        document.body.appendChild(page);
    }
    
    function createSearchResultPage() {
        var page = document.createElement('div');
        page.id = 'search-page';
        page.className = 'page-container';
        page.style.display = 'none';
        page.innerHTML = `
            <div class="page-header">
                <div class="page-header-content">
                    <a href="javascript:;" class="back-home"><i class="iconfont icon-fanhui"></i> 返回首页</a>
                    <h1>搜索结果</h1>
                    <div class="search-result-info">
                        <span>搜索关键词：<strong class="search-keyword"></strong></span>
                        <span>找到 <strong class="result-count">0</strong> 件商品</span>
                    </div>
                </div>
            </div>
            <div class="page-main">
                <div class="search-filter">
                    <div class="filter-sort">
                        <span>排序：</span>
                        <button class="sort-btn active" data-sort="default">综合</button>
                        <button class="sort-btn" data-sort="sales">销量</button>
                        <button class="sort-btn" data-sort="price-asc">价格升序</button>
                        <button class="sort-btn" data-sort="price-desc">价格降序</button>
                    </div>
                </div>
                <div class="search-results" id="search-results-list"></div>
            </div>
        `;
        document.body.appendChild(page);
    }
    
    function createNoResultModal() {
        var modal = document.createElement('div');
        modal.id = 'no-result-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content no-result-modal">
                <div class="no-result-icon">
                    <i class="iconfont icon-sousuo"></i>
                </div>
                <h3>未搜索到该相关</h3>
                <p>抱歉，没有找到与 "<strong class="search-keyword-display"></strong>" 相关的商品</p>
                <div class="no-result-suggestions">
                    <p>您可以：</p>
                    <ul>
                        <li>检查输入的关键词是否正确</li>
                        <li>尝试使用其他相关关键词</li>
                        <li>浏览热门商品</li>
                    </ul>
                </div>
                <button class="btn-close-modal">我知道了</button>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    function createSideNavModals() {
        var modalsData = {
            'often': {
                title: '我常逛的',
                content: `
                    <div class="modal-section">
                        <h4>最近浏览</h4>
                        <div class="modal-products">
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/1.png" alt="">
                                <p>时尚连衣裙</p>
                                <span class="price">¥199</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/2.png" alt="">
                                <p>休闲衬衫</p>
                                <span class="price">¥159</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/3.png" alt="">
                                <p>智能手表</p>
                                <span class="price">¥599</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>我的足迹</h4>
                        <ul class="modal-list">
                            <li><a href="javascript:;">女装 / 男装 / 内衣</a></li>
                            <li><a href="javascript:;">鞋靴 / 箱包 / 配件</a></li>
                            <li><a href="javascript:;">数码 / 手机 / 家电</a></li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <a href="javascript:;" class="view-history">查看全部足迹</a>
                    </div>
                `
            },
            'fashion': {
                title: '时尚',
                content: `
                    <div class="modal-section">
                        <h4>热门推荐</h4>
                        <div class="modal-products">
                            <div class="modal-product-item">
                                <img src="img/fashion/1-1.jpg" alt="">
                                <p>新款连衣裙</p>
                                <span class="price">¥299</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/fashion/1-2.jpg" alt="">
                                <p>时尚女包</p>
                                <span class="price">¥399</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/fashion/1-3.jpg" alt="">
                                <p>潮流女鞋</p>
                                <span class="price">¥459</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>时尚分类</h4>
                        <div class="modal-tags">
                            <a href="javascript:;">女装</a>
                            <a href="javascript:;">男装</a>
                            <a href="javascript:;">内衣</a>
                            <a href="javascript:;">鞋靴</a>
                            <a href="javascript:;">箱包</a>
                            <a href="javascript:;">配件</a>
                            <a href="javascript:;">运动</a>
                            <a href="javascript:;">户外</a>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>品牌精选</h4>
                        <div class="modal-brands">
                            <span>优衣库</span>
                            <span>H&M</span>
                            <span>ZARA</span>
                            <span>GAP</span>
                            <span>耐克</span>
                            <span>阿迪达斯</span>
                        </div>
                    </div>
                `
            },
            'quality': {
                title: '品质',
                content: `
                    <div class="modal-section">
                        <h4>品质生活</h4>
                        <div class="modal-products">
                            <div class="modal-product-item">
                                <img src="img/quality/1-1.jpg" alt="">
                                <p>精选美食</p>
                                <span class="price">¥88</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/quality/1-3.jpg" alt="">
                                <p>品质家居</p>
                                <span class="price">¥599</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/quality/2-1.jpg" alt="">
                                <p>品牌手表</p>
                                <span class="price">¥1299</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>品质分类</h4>
                        <div class="modal-tags">
                            <a href="javascript:;">进口食品</a>
                            <a href="javascript:;">品质家电</a>
                            <a href="javascript:;">高端数码</a>
                            <a href="javascript:;">精品家居</a>
                            <a href="javascript:;">奢侈品牌</a>
                            <a href="javascript:;">全球购</a>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>品质服务</h4>
                        <ul class="modal-list">
                            <li><i class="iconfont icon-baozhang"></i> 正品保障</li>
                            <li><i class="iconfont icon-tuihuo"></i> 7天无理由退换</li>
                            <li><i class="iconfont icon-kuaidi"></i> 顺丰包邮</li>
                            <li><i class="iconfont icon-kefu"></i> 专属客服</li>
                        </ul>
                    </div>
                `
            },
            'feature': {
                title: '特色',
                content: `
                    <div class="modal-section">
                        <h4>特色好物</h4>
                        <div class="modal-products">
                            <div class="modal-product-item">
                                <img src="img/feature/1-1.jpg" alt="">
                                <p>智能折叠电动车</p>
                                <span class="price">¥2999</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/feature/1-2.jpg" alt="">
                                <p>创意摆件</p>
                                <span class="price">¥199</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/feature/1-3.jpg" alt="">
                                <p>智能家居</p>
                                <span class="price">¥899</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>特色市场</h4>
                        <div class="modal-tags">
                            <a href="javascript:;">极有家</a>
                            <a href="javascript:;">淘宝众筹</a>
                            <a href="javascript:;">特色中国</a>
                            <a href="javascript:;">腔调</a>
                            <a href="javascript:;">潮店街</a>
                            <a href="javascript:;">爱逛街</a>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>特色服务</h4>
                        <ul class="modal-list">
                            <li><a href="javascript:;">定制服务</a></li>
                            <li><a href="javascript:;">DIY手工</a></li>
                            <li><a href="javascript:;">设计师款</a></li>
                            <li><a href="javascript:;">限量版</a></li>
                        </ul>
                    </div>
                `
            },
            'benefits': {
                title: '实惠',
                content: `
                    <div class="modal-section">
                        <h4>超值特惠</h4>
                        <div class="modal-products">
                            <div class="modal-product-item">
                                <img src="img/benefits/1.jpg" alt="">
                                <p>特价商品</p>
                                <span class="price">¥9.9</span>
                                <span class="discount">原价¥99</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/benefits/3.jpg" alt="">
                                <p>十元包邮</p>
                                <span class="price">¥10</span>
                                <span class="discount">原价¥50</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/benefits/5.jpg" alt="">
                                <p>限时抢购</p>
                                <span class="price">¥29.9</span>
                                <span class="discount">原价¥129</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>实惠专区</h4>
                        <div class="modal-tags">
                            <a href="javascript:;">天天特价</a>
                            <a href="javascript:;">聚划算</a>
                            <a href="javascript:;">淘抢购</a>
                            <a href="javascript:;">品牌清仓</a>
                            <a href="javascript:;">断码特惠</a>
                            <a href="javascript:;">付邮试用</a>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>优惠券中心</h4>
                        <div class="coupon-list">
                            <div class="coupon-item">
                                <span class="coupon-value">¥50</span>
                                <span class="coupon-condition">满200可用</span>
                                <button class="btn-get-coupon">领取</button>
                            </div>
                            <div class="coupon-item">
                                <span class="coupon-value">¥100</span>
                                <span class="coupon-condition">满500可用</span>
                                <button class="btn-get-coupon">领取</button>
                            </div>
                            <div class="coupon-item">
                                <span class="coupon-value">¥200</span>
                                <span class="coupon-condition">满1000可用</span>
                                <button class="btn-get-coupon">领取</button>
                            </div>
                        </div>
                    </div>
                `
            },
            'guess-like': {
                title: '猜你喜欢',
                content: `
                    <div class="modal-section">
                        <h4>为你推荐</h4>
                        <div class="modal-products grid-4">
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/1.png" alt="">
                                <p>时尚女装</p>
                                <span class="price">¥199</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/2.png" alt="">
                                <p>休闲男装</p>
                                <span class="price">¥159</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/3.png" alt="">
                                <p>智能手表</p>
                                <span class="price">¥599</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/4.png" alt="">
                                <p>运动潮鞋</p>
                                <span class="price">¥899</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/5.png" alt="">
                                <p>轻奢女包</p>
                                <span class="price">¥1299</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/6.png" alt="">
                                <p>护肤套装</p>
                                <span class="price">¥688</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/7.png" alt="">
                                <p>蓝牙耳机</p>
                                <span class="price">¥399</span>
                            </div>
                            <div class="modal-product-item">
                                <img src="img/guessYouLike/8.png" alt="">
                                <p>时尚配饰</p>
                                <span class="price">¥299</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-section">
                        <h4>推荐理由</h4>
                        <ul class="modal-list">
                            <li>根据你的浏览历史推荐</li>
                            <li>热门商品精选</li>
                            <li>新品上市推荐</li>
                            <li>好友购买过的商品</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <a href="javascript:;" class="refresh-recommend">换一批</a>
                    </div>
                `
            }
        };
        
        for (var key in modalsData) {
            if (modalsData.hasOwnProperty(key)) {
                var modal = document.createElement('div');
                modal.id = 'sidenav-' + key + '-modal';
                modal.className = 'modal-overlay sidenav-modal';
                modal.innerHTML = `
                    <div class="modal-content sidenav-modal-content">
                        <span class="modal-close">&times;</span>
                        <div class="modal-header">
                            <h2>${modalsData[key].title}</h2>
                        </div>
                        <div class="modal-body">
                            ${modalsData[key].content}
                        </div>
                    </div>
                `;
                document.body.appendChild(modal);
            }
        }
    }
    
    function bindEvents() {
        var loginBtn = document.querySelector('.left-1');
        var registerBtn = document.querySelector('.left-2');
        var cartLink = document.querySelector('.shopping-cart a');
        var favoriteLink = document.querySelector('.favorite a');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showModal('login-modal');
            });
        }
        
        if (registerBtn) {
            registerBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showModal('register-modal');
            });
        }
        
        var sideUserLogin = document.querySelector('.user ul li:first-child a');
        var sideUserRegister = document.querySelector('.user ul li:nth-child(2) a');
        
        if (sideUserLogin) {
            sideUserLogin.addEventListener('click', function(e) {
                e.preventDefault();
                showModal('login-modal');
            });
        }
        
        if (sideUserRegister) {
            sideUserRegister.addEventListener('click', function(e) {
                e.preventDefault();
                showModal('register-modal');
            });
        }
        
        bindModalEvents();
        
        if (cartLink) {
            cartLink.addEventListener('click', function(e) {
                e.preventDefault();
                showCartPage();
            });
        }
        
        if (favoriteLink) {
            favoriteLink.addEventListener('click', function(e) {
                e.preventDefault();
                showFavoritePage();
            });
        }
        
        bindSideNavEvents();
        bindSearchEvents();
        bindPageEvents();
    }
    
    function bindModalEvents() {
        var modals = document.querySelectorAll('.modal-overlay');
        
        modals.forEach(function(modal) {
            var closeBtn = modal.querySelector('.modal-close');
            var closeModalBtn = modal.querySelector('.btn-close-modal');
            
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    hideModal(modal.id);
                });
            }
            
            if (closeModalBtn) {
                closeModalBtn.addEventListener('click', function() {
                    hideModal(modal.id);
                });
            }
            
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    hideModal(modal.id);
                }
            });
        });
        
        var goRegister = document.querySelector('.go-register');
        var goLogin = document.querySelector('.go-login');
        
        if (goRegister) {
            goRegister.addEventListener('click', function() {
                hideModal('login-modal');
                showModal('register-modal');
            });
        }
        
        if (goLogin) {
            goLogin.addEventListener('click', function() {
                hideModal('register-modal');
                showModal('login-modal');
            });
        }
        
        var loginForm = document.querySelector('.login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handleLogin();
            });
        }
        
        var registerForm = document.querySelector('.register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handleRegister();
            });
        }
        
        var sendCodeBtn = document.getElementById('send-code');
        if (sendCodeBtn) {
            sendCodeBtn.addEventListener('click', function() {
                handleSendCode();
            });
        }
    }
    
    function bindSideNavEvents() {
        var sideNavItems = {
            'often': 'sidenav-often-modal',
            'fashion': 'sidenav-fashion-modal',
            'quality': 'sidenav-quality-modal',
            'feature': 'sidenav-feature-modal',
            'benefits': 'sidenav-benefits-modal',
            'guess-like': 'sidenav-guess-like-modal'
        };
        
        for (var key in sideNavItems) {
            if (sideNavItems.hasOwnProperty(key)) {
                var item = document.querySelector('.fixed-nav .' + key);
                if (item) {
                    item.addEventListener('click', function(e) {
                        e.preventDefault();
                        var modalId = sideNavItems[this.className.split(' ')[0]];
                        if (modalId) {
                            showModal(modalId);
                        }
                    }.bind({ className: key }));
                }
            }
        }
    }
    
    function bindSearchEvents() {
        var searchForms = document.querySelectorAll('.search .form');
        
        searchForms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                var textInput = form.querySelector('.text');
                if (textInput) {
                    var keyword = textInput.value.trim();
                    if (keyword) {
                        handleSearch(keyword);
                    }
                }
            });
        });
        
        var fixedSearchForms = document.querySelectorAll('.fixed-search .form');
        fixedSearchForms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                var textInput = form.querySelector('.text');
                if (textInput) {
                    var keyword = textInput.value.trim();
                    if (keyword) {
                        handleSearch(keyword);
                    }
                }
            });
        });
    }
    
    function bindPageEvents() {
        var backHomeBtns = document.querySelectorAll('.back-home');
        backHomeBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                hideAllPages();
            });
        });
        
        var favoriteTabs = document.querySelectorAll('.favorite-tabs .tab-btn');
        favoriteTabs.forEach(function(tab) {
            tab.addEventListener('click', function() {
                var category = this.getAttribute('data-category');
                filterFavoriteItems(category);
                
                favoriteTabs.forEach(function(t) { t.classList.remove('active'); });
                this.classList.add('active');
            });
        });
        
        var sortBtns = document.querySelectorAll('.sort-btn');
        sortBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var sort = this.getAttribute('data-sort');
                sortSearchResults(sort);
                
                sortBtns.forEach(function(b) { b.classList.remove('active'); });
                this.classList.add('active');
            });
        });
    }
    
    function showModal(modalId) {
        var modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    
    function hideModal(modalId) {
        var modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    function handleLogin() {
        var username = document.getElementById('login-username').value.trim();
        var password = document.getElementById('login-password').value;
        
        if (!username) {
            alert('请输入用户名');
            return;
        }
        
        if (!password) {
            alert('请输入密码');
            return;
        }
        
        if (users[username] && users[username].password === password) {
            currentUser = {
                username: username,
                nickname: users[username].nickname,
                isAdmin: users[username].isAdmin
            };
            
            updateUserUI();
            hideModal('login-modal');
            
            if (currentUser.isAdmin) {
                alert('管理员登录成功！欢迎回来，' + currentUser.nickname);
            } else {
                alert('登录成功！欢迎回来，' + currentUser.nickname);
            }
        } else {
            alert('用户名或密码错误');
        }
    }
    
    function handleRegister() {
        var username = document.getElementById('register-username').value.trim();
        var phone = document.getElementById('register-phone').value.trim();
        var code = document.getElementById('register-code').value.trim();
        var password = document.getElementById('register-password').value;
        var password2 = document.getElementById('register-password2').value;
        var agreeTerms = document.getElementById('agree-terms').checked;
        
        if (!username || username.length < 4 || username.length > 20) {
            alert('用户名需要4-20位字符');
            return;
        }
        
        if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
            alert('请输入正确的手机号');
            return;
        }
        
        if (!code) {
            alert('请输入验证码');
            return;
        }
        
        if (!password || password.length < 6 || password.length > 20) {
            alert('密码需要6-20位字符');
            return;
        }
        
        if (password !== password2) {
            alert('两次输入的密码不一致');
            return;
        }
        
        if (!agreeTerms) {
            alert('请先同意服务协议');
            return;
        }
        
        if (users[username]) {
            alert('用户名已存在');
            return;
        }
        
        users[username] = {
            password: password,
            isAdmin: false,
            nickname: username
        };
        
        alert('注册成功！请登录');
        hideModal('register-modal');
        showModal('login-modal');
        
        document.getElementById('register-username').value = '';
        document.getElementById('register-phone').value = '';
        document.getElementById('register-code').value = '';
        document.getElementById('register-password').value = '';
        document.getElementById('register-password2').value = '';
    }
    
    function handleSendCode() {
        var phone = document.getElementById('register-phone').value.trim();
        var btn = document.getElementById('send-code');
        
        if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
            alert('请输入正确的手机号');
            return;
        }
        
        var countdown = 60;
        btn.disabled = true;
        btn.textContent = countdown + 's后重发';
        
        var timer = setInterval(function() {
            countdown--;
            if (countdown <= 0) {
                clearInterval(timer);
                btn.disabled = false;
                btn.textContent = '获取验证码';
            } else {
                btn.textContent = countdown + 's后重发';
            }
        }, 1000);
        
        alert('验证码已发送至 ' + phone + '（测试验证码：123456）');
    }
    
    function updateUserUI() {
        var loginBtn = document.querySelector('.left-1');
        var registerBtn = document.querySelector('.left-2');
        var userP1 = document.querySelector('.user .p-1');
        
        if (currentUser) {
            if (loginBtn) {
                loginBtn.textContent = currentUser.nickname;
                loginBtn.classList.remove('active');
            }
            if (registerBtn) {
                registerBtn.textContent = '退出登录';
                registerBtn.onclick = function(e) {
                    e.preventDefault();
                    handleLogout();
                };
            }
            if (userP1) {
                userP1.textContent = 'Hi! ' + currentUser.nickname;
            }
        } else {
            if (loginBtn) {
                loginBtn.textContent = '亲，请登录';
                loginBtn.classList.add('active');
                loginBtn.onclick = function(e) {
                    e.preventDefault();
                    showModal('login-modal');
                };
            }
            if (registerBtn) {
                registerBtn.textContent = '免费注册';
                registerBtn.onclick = function(e) {
                    e.preventDefault();
                    showModal('register-modal');
                };
            }
            if (userP1) {
                userP1.textContent = 'Hi!你好';
            }
        }
    }
    
    function handleLogout() {
        currentUser = null;
        updateUserUI();
        alert('已退出登录');
    }
    
    function showCartPage() {
        document.getElementById('main').style.display = 'none';
        document.getElementById('header').style.display = 'none';
        document.getElementById('search').style.display = 'none';
        document.querySelector('.fixed-nav').style.display = 'none';
        document.querySelector('.fixed-search').style.display = 'none';
        
        var cartPage = document.getElementById('cart-page');
        cartPage.style.display = 'block';
        
        renderCartItems();
        
        if (currentUser) {
            var userName = cartPage.querySelector('.user-name');
            if (userName) {
                userName.textContent = currentUser.nickname;
            }
        }
    }
    
    function showFavoritePage() {
        document.getElementById('main').style.display = 'none';
        document.getElementById('header').style.display = 'none';
        document.getElementById('search').style.display = 'none';
        document.querySelector('.fixed-nav').style.display = 'none';
        document.querySelector('.fixed-search').style.display = 'none';
        
        var favoritePage = document.getElementById('favorite-page');
        favoritePage.style.display = 'block';
        
        renderFavoriteItems('all');
        
        if (currentUser) {
            var userName = favoritePage.querySelector('.user-name');
            if (userName) {
                userName.textContent = currentUser.nickname;
            }
        }
    }
    
    function showSearchPage(keyword, results) {
        document.getElementById('main').style.display = 'none';
        document.getElementById('header').style.display = 'none';
        document.getElementById('search').style.display = 'none';
        document.querySelector('.fixed-nav').style.display = 'none';
        document.querySelector('.fixed-search').style.display = 'none';
        
        var searchPage = document.getElementById('search-page');
        searchPage.style.display = 'block';
        
        var keywordDisplay = searchPage.querySelector('.search-keyword');
        var resultCount = searchPage.querySelector('.result-count');
        
        if (keywordDisplay) keywordDisplay.textContent = keyword;
        if (resultCount) resultCount.textContent = results.length;
        
        renderSearchResults(results);
    }
    
    function hideAllPages() {
        var pages = document.querySelectorAll('.page-container');
        pages.forEach(function(page) {
            page.style.display = 'none';
        });
        
        document.getElementById('main').style.display = 'block';
        document.getElementById('header').style.display = 'block';
        document.getElementById('search').style.display = 'block';
        document.querySelector('.fixed-nav').style.display = 'block';
        document.querySelector('.fixed-search').style.display = 'block';
        
        document.body.style.overflow = 'auto';
    }
    
    function renderCartItems() {
        var cartItemsList = document.getElementById('cart-items-list');
        var cartEmpty = document.getElementById('cart-empty');
        var cartContainer = document.querySelector('.cart-container');
        
        if (cartItems.length === 0) {
            cartEmpty.style.display = 'block';
            cartContainer.style.display = 'none';
            return;
        }
        
        cartEmpty.style.display = 'none';
        cartContainer.style.display = 'block';
        
        var html = '';
        cartItems.forEach(function(item, index) {
            html += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-checkbox">
                        <input type="checkbox" class="item-checkbox" ${item.selected ? 'checked' : ''}>
                    </div>
                    <div class="cart-info">
                        <div class="cart-item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-name">
                            <a href="javascript:;">${item.name}</a>
                        </div>
                    </div>
                    <div class="cart-price">
                        <span class="item-price">¥${item.price.toFixed(2)}</span>
                    </div>
                    <div class="cart-quantity">
                        <div class="quantity-control">
                            <button class="btn-quantity btn-minus" data-action="minus">-</button>
                            <input type="text" class="quantity-input" value="${item.quantity}" min="1">
                            <button class="btn-quantity btn-plus" data-action="plus">+</button>
                        </div>
                    </div>
                    <div class="cart-subtotal">
                        <span class="item-subtotal">¥${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div class="cart-action">
                        <a href="javascript:;" class="action-favorite">移入收藏夹</a>
                        <a href="javascript:;" class="action-delete">删除</a>
                    </div>
                </div>
            `;
        });
        
        cartItemsList.innerHTML = html;
        
        bindCartItemEvents();
        updateCartSummary();
    }
    
    function bindCartItemEvents() {
        var itemCheckboxes = document.querySelectorAll('.item-checkbox');
        itemCheckboxes.forEach(function(checkbox) {
            checkbox.addEventListener('change', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                
                var item = cartItems.find(function(i) { return i.id === itemId; });
                if (item) {
                    item.selected = this.checked;
                }
                
                updateSelectAllStatus();
                updateCartSummary();
            });
        });
        
        var selectAll = document.getElementById('select-all');
        var selectAllFooter = document.getElementById('select-all-footer');
        
        if (selectAll) {
            selectAll.addEventListener('change', function() {
                var isChecked = this.checked;
                selectAllFooter.checked = isChecked;
                
                itemCheckboxes.forEach(function(cb) {
                    cb.checked = isChecked;
                });
                
                cartItems.forEach(function(item) {
                    item.selected = isChecked;
                });
                
                updateCartSummary();
            });
        }
        
        if (selectAllFooter) {
            selectAllFooter.addEventListener('change', function() {
                var isChecked = this.checked;
                selectAll.checked = isChecked;
                
                itemCheckboxes.forEach(function(cb) {
                    cb.checked = isChecked;
                });
                
                cartItems.forEach(function(item) {
                    item.selected = isChecked;
                });
                
                updateCartSummary();
            });
        }
        
        var btnMinus = document.querySelectorAll('.btn-minus');
        var btnPlus = document.querySelectorAll('.btn-plus');
        var quantityInputs = document.querySelectorAll('.quantity-input');
        
        btnMinus.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                var quantityInput = cartItem.querySelector('.quantity-input');
                var currentQuantity = parseInt(quantityInput.value);
                
                if (currentQuantity > 1) {
                    quantityInput.value = currentQuantity - 1;
                    updateCartItemQuantity(itemId, currentQuantity - 1);
                }
            });
        });
        
        btnPlus.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                var quantityInput = cartItem.querySelector('.quantity-input');
                var currentQuantity = parseInt(quantityInput.value);
                
                quantityInput.value = currentQuantity + 1;
                updateCartItemQuantity(itemId, currentQuantity + 1);
            });
        });
        
        quantityInputs.forEach(function(input) {
            input.addEventListener('change', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                var value = parseInt(this.value);
                
                if (isNaN(value) || value < 1) {
                    value = 1;
                    this.value = 1;
                }
                
                updateCartItemQuantity(itemId, value);
            });
        });
        
        var deleteBtns = document.querySelectorAll('.action-delete');
        deleteBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                
                if (confirm('确定要删除该商品吗？')) {
                    removeCartItem(itemId);
                }
            });
        });
        
        var favoriteBtns = document.querySelectorAll('.action-favorite');
        favoriteBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var cartItem = this.closest('.cart-item');
                var itemId = parseInt(cartItem.getAttribute('data-id'));
                
                moveToFavorite(itemId);
            });
        });
        
        var deleteSelected = document.querySelector('.delete-selected');
        if (deleteSelected) {
            deleteSelected.addEventListener('click', function() {
                var selectedCount = cartItems.filter(function(item) { return item.selected; }).length;
                if (selectedCount === 0) {
                    alert('请先选择要删除的商品');
                    return;
                }
                
                if (confirm('确定要删除选中的 ' + selectedCount + ' 件商品吗？')) {
                    cartItems = cartItems.filter(function(item) { return !item.selected; });
                    renderCartItems();
                }
            });
        }
        
        var clearCart = document.querySelector('.clear-cart');
        if (clearCart) {
            clearCart.addEventListener('click', function() {
                if (cartItems.length === 0) {
                    alert('购物车已经是空的了');
                    return;
                }
                
                if (confirm('确定要清空购物车吗？')) {
                    cartItems = [];
                    renderCartItems();
                }
            });
        }
        
        var checkoutBtn = document.querySelector('.btn-checkout');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', function() {
                var selectedItems = cartItems.filter(function(item) { return item.selected; });
                if (selectedItems.length === 0) {
                    alert('请先选择要结算的商品');
                    return;
                }
                
                var total = selectedItems.reduce(function(sum, item) {
                    return sum + (item.price * item.quantity);
                }, 0);
                
                alert('结算成功！共 ' + selectedItems.length + ' 件商品，合计 ¥' + total.toFixed(2));
                
                cartItems = cartItems.filter(function(item) { return !item.selected; });
                renderCartItems();
            });
        }
    }
    
    function updateCartItemQuantity(itemId, quantity) {
        var item = cartItems.find(function(i) { return i.id === itemId; });
        if (item) {
            item.quantity = quantity;
        }
        updateCartSummary();
        
        var cartItem = document.querySelector('.cart-item[data-id="' + itemId + '"]');
        if (cartItem) {
            var subtotal = cartItem.querySelector('.item-subtotal');
            if (subtotal && item) {
                subtotal.textContent = '¥' + (item.price * item.quantity).toFixed(2);
            }
        }
    }
    
    function removeCartItem(itemId) {
        cartItems = cartItems.filter(function(item) { return item.id !== itemId; });
        renderCartItems();
    }
    
    function moveToFavorite(itemId) {
        var item = cartItems.find(function(i) { return i.id === itemId; });
        if (item) {
            var exists = favoriteItems.some(function(f) { return f.id === itemId; });
            if (!exists) {
                favoriteItems.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    category: '其他'
                });
            }
            
            removeCartItem(itemId);
            alert('已移入收藏夹');
        }
    }
    
    function updateSelectAllStatus() {
        var itemCheckboxes = document.querySelectorAll('.item-checkbox');
        var selectAll = document.getElementById('select-all');
        var selectAllFooter = document.getElementById('select-all-footer');
        
        var allChecked = itemCheckboxes.length > 0 && Array.from(itemCheckboxes).every(function(cb) { return cb.checked; });
        
        if (selectAll) selectAll.checked = allChecked;
        if (selectAllFooter) selectAllFooter.checked = allChecked;
    }
    
    function updateCartSummary() {
        var selectedItems = cartItems.filter(function(item) { return item.selected; });
        var selectedCount = selectedItems.reduce(function(sum, item) { return sum + item.quantity; }, 0);
        var totalPrice = selectedItems.reduce(function(sum, item) {
            return sum + (item.price * item.quantity);
        }, 0);
        
        var selectedCountEl = document.querySelector('.selected-count');
        var totalPriceEl = document.querySelector('.total-price');
        
        if (selectedCountEl) selectedCountEl.textContent = selectedCount;
        if (totalPriceEl) totalPriceEl.textContent = '¥' + totalPrice.toFixed(2);
    }
    
    function renderFavoriteItems(category) {
        var favoriteItemsList = document.getElementById('favorite-items-list');
        var favoriteEmpty = document.getElementById('favorite-empty');
        
        var filteredItems = category === 'all' 
            ? favoriteItems 
            : favoriteItems.filter(function(item) { return item.category === category; });
        
        if (filteredItems.length === 0) {
            favoriteEmpty.style.display = 'block';
            favoriteItemsList.style.display = 'none';
            return;
        }
        
        favoriteEmpty.style.display = 'none';
        favoriteItemsList.style.display = 'grid';
        
        var html = '';
        filteredItems.forEach(function(item) {
            html += `
                <div class="favorite-item" data-id="${item.id}">
                    <div class="favorite-item-img">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="favorite-overlay">
                            <a href="javascript:;" class="overlay-btn add-cart">加入购物车</a>
                            <a href="javascript:;" class="overlay-btn remove-favorite">取消收藏</a>
                        </div>
                    </div>
                    <div class="favorite-item-info">
                        <h3 class="favorite-item-name">${item.name}</h3>
                        <span class="favorite-item-price">¥${item.price.toFixed(2)}</span>
                        <span class="favorite-item-category">${item.category}</span>
                    </div>
                </div>
            `;
        });
        
        favoriteItemsList.innerHTML = html;
        
        bindFavoriteItemEvents();
    }
    
    function bindFavoriteItemEvents() {
        var addCartBtns = document.querySelectorAll('.add-cart');
        addCartBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var favoriteItem = this.closest('.favorite-item');
                var itemId = parseInt(favoriteItem.getAttribute('data-id'));
                
                addToCart(itemId);
            });
        });
        
        var removeFavoriteBtns = document.querySelectorAll('.remove-favorite');
        removeFavoriteBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var favoriteItem = this.closest('.favorite-item');
                var itemId = parseInt(favoriteItem.getAttribute('data-id'));
                
                if (confirm('确定要取消收藏该商品吗？')) {
                    removeFavorite(itemId);
                }
            });
        });
    }
    
    function filterFavoriteItems(category) {
        renderFavoriteItems(category);
    }
    
    function addToCart(itemId) {
        var item = favoriteItems.find(function(i) { return i.id === itemId; });
        if (item) {
            var cartItem = cartItems.find(function(c) { return c.id === itemId; });
            if (cartItem) {
                cartItem.quantity++;
            } else {
                cartItems.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1,
                    image: item.image,
                    selected: true
                });
            }
            alert('已加入购物车');
        }
    }
    
    function removeFavorite(itemId) {
        favoriteItems = favoriteItems.filter(function(item) { return item.id !== itemId; });
        
        var activeTab = document.querySelector('.favorite-tabs .tab-btn.active');
        var category = activeTab ? activeTab.getAttribute('data-category') : 'all';
        
        renderFavoriteItems(category);
    }
    
    function handleSearch(keyword) {
        var results = products.filter(function(product) {
            return product.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1 ||
                   product.category.toLowerCase().indexOf(keyword.toLowerCase()) !== -1;
        });
        
        if (results.length === 0) {
            var keywordDisplay = document.querySelector('.search-keyword-display');
            if (keywordDisplay) {
                keywordDisplay.textContent = keyword;
            }
            showModal('no-result-modal');
        } else {
            showSearchPage(keyword, results);
        }
    }
    
    function renderSearchResults(results) {
        var searchResultsList = document.getElementById('search-results-list');
        
        if (results.length === 0) {
            searchResultsList.innerHTML = `
                <div class="no-results">
                    <h3>未找到相关商品</h3>
                    <p>请尝试其他关键词</p>
                </div>
            `;
            return;
        }
        
        var html = '';
        results.forEach(function(product) {
            html += `
                <div class="search-result-item">
                    <div class="result-item-img">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="result-item-info">
                        <h3 class="result-item-name">${product.name}</h3>
                        <div class="result-item-price">
                            <span class="price">¥${product.price.toFixed(2)}</span>
                            <span class="sales">月销${product.sales}笔</span>
                        </div>
                        <div class="result-item-actions">
                            <button class="btn-add-cart-small">加入购物车</button>
                            <button class="btn-add-favorite-small">加入收藏</button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        searchResultsList.innerHTML = html;
    }
    
    function sortSearchResults(sortType) {
        var keywordEl = document.querySelector('.search-keyword');
        var keyword = keywordEl ? keywordEl.textContent : '';
        
        var results = products.filter(function(product) {
            return product.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1 ||
                   product.category.toLowerCase().indexOf(keyword.toLowerCase()) !== -1;
        });
        
        switch (sortType) {
            case 'sales':
                results.sort(function(a, b) { return b.sales - a.sales; });
                break;
            case 'price-asc':
                results.sort(function(a, b) { return a.price - b.price; });
                break;
            case 'price-desc':
                results.sort(function(a, b) { return b.price - a.price; });
                break;
            default:
                break;
        }
        
        renderSearchResults(results);
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
