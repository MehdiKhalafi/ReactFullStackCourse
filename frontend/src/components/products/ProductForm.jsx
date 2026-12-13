
import { useEffect, useState } from "react";

function ProductForm({
    onSubmit,
    onCancel,
    initialData,
    submitLabel,
    categories
}) {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
    });

    const [errors, setErrors] = useState({});
    const [image, setImage] = useState(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name ?? "",
                description: initialData.description ?? "",
                price: initialData.price ?? "",
                stock: initialData.stock ?? "",
                categoryId: initialData.categoryId ?? "",
            });
        } else {
            setFormData({
                name: "",
                description: "",
                price: "",
                stock: "",
                categoryId: ""
            });
        }

        setErrors({});
        setImage(null);
    }, [initialData]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function handleImageChange(event) {
    const file = event.target.files[0];
    setImage(file || null);
}

    function validate() {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "نام محصول الزامی است";
        }
        else if (formData.name.trim().length < 2) {
            newErrors.name = "نام محصول باید حداقل ۲ کاراکتر باشد";
        }

        if (
            formData.price === "" ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            newErrors.price = "قیمت باید بیشتر از صفر باشد";
        }

        if (
            formData.stock === "" ||
            !Number.isInteger(Number(formData.stock)) ||
            Number(formData.stock) < 0
        ) {
            newErrors.stock = "موجودی باید یک عدد صحیح نامنفی باشد";
        }

        if (!formData.categoryId) {
       newErrors.categoryId = "انتخاب دسته‌بندی الزامی است";
    }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!validate()) return;

        const product = {
            name: formData.name.trim(),
            description: formData.description.trim(),
            price: Number(formData.price),
            stock: Number(formData.stock),
            categoryId: Number(formData.categoryId),
            image: image
        };

        await onSubmit(product);
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>نام محصول</label>

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="مثلاً Asus ROG"
                />

                {errors.name && (
                    <span className="field-error">
                        {errors.name}
                    </span>
                )}
            </div>

            <div className="form-group">
                <label>توضیحات</label>

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="توضیحات محصول"
                    rows="3"
                />
            </div>
            <div className="form-group">


    <div className="form-group">
    <label>تصویر محصول</label>
    <input
        type="file"
        name="image"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleImageChange}
    />
    </div>
    <label>دسته‌بندی</label>

    <select
        name="categoryId"
        value={formData.categoryId}
        onChange={handleChange}
    >
        <option value="">انتخاب دسته‌بندی</option>

        {categories.map(category => (
            <option key={category.id} value={category.id}>
                {category.name}
            </option>
        ))}
    </select>
    {errors.categoryId && (
    <span className="field-error">
        {errors.categoryId}
    </span>
)}
</div>

            <div className="form-row">
                <div className="form-group">
                    <label>قیمت (تومان)</label>

                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0.01"
                        step="0.01"
                        placeholder="50000000"
                    />

                    {errors.price && (
                        <span className="field-error">
                            {errors.price}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label>موجودی</label>

                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        step="1"
                        placeholder="10"
                    />

                    {errors.stock && (
                        <span className="field-error">
                            {errors.stock}
                        </span>
                    )}
                </div>
            </div>

            <div className="form-actions">
                <button type="submit" className="save-button">
                    {submitLabel}
                </button>

                <button
                    type="button"
                    className="cancel-button"
                    onClick={onCancel}
                >
                    انصراف
                </button>
            </div>
        </form>
    );
}

export default ProductForm;
